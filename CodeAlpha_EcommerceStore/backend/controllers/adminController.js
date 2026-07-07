const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Category = require('../models/Category');
const UserAccess = require('../models/UserAccess');
const AdminActivity = require('../models/AdminActivity');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

async function logAdminAction(adminId, action, targetType = 'general', targetId = '', details = {}) {
  await AdminActivity.create({ admin: adminId, action, targetType, targetId, details });
}

const getDashboard = asyncHandler(async (req, res) => {
  const [totalUsers, totalProducts, totalOrders, totalRevenue, recentOrders, lowStockProducts, recentUsers] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, totalRevenue: { $sum: '$grandTotal' } } }]),
    Order.find().sort({ createdAt: -1 }).limit(5).populate('user'),
    Product.find({ stock: { $lte: 5 } }).sort({ stock: 1 }).limit(10),
    User.find().sort({ createdAt: -1 }).limit(5),
  ]);

  const monthlyRevenue = await Order.aggregate([
    {
      $group: {
        _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } },
        revenue: { $sum: '$grandTotal' },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  const topSellingProducts = await Order.aggregate([
    { $unwind: '$products' },
    { $group: { _id: '$products.product', totalSold: { $sum: '$products.quantity' } } },
    { $sort: { totalSold: -1 } },
    { $limit: 5 },
  ]);

  const topProducts = await Product.find({ _id: { $in: topSellingProducts.map(item => item._id) } });

  return ApiResponse.success(res, 'Dashboard data fetched', {
    totals: {
      users: totalUsers,
      products: totalProducts,
      orders: totalOrders,
      revenue: totalRevenue[0]?.totalRevenue || 0,
    },
    monthlyRevenue,
    recentOrders,
    topSellingProducts: topProducts.map(product => ({
      product,
      totalSold: topSellingProducts.find(item => item._id.toString() === product._id.toString())?.totalSold || 0,
    })),
    lowStockProducts,
    recentUsers,
  });
});

const getUsers = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const search = req.query.search || '';
  const query = search ? { $or: [{ firstName: new RegExp(search, 'i') }, { lastName: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }] } : {};
  const totalUsers = await User.countDocuments(query);
  const users = await User.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
  return ApiResponse.success(res, 'Users fetched', { users, page, limit, totalUsers, totalPages: Math.ceil(totalUsers / limit) });
});

const getUserById = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ApiError(404, 'User not found'));
  return ApiResponse.success(res, 'User fetched', { user });
});

const updateUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ApiError(404, 'User not found'));
  Object.assign(user, req.body);
  await user.save();
  await logAdminAction(req.user.id, 'Updated user', 'user', user._id.toString(), { fields: Object.keys(req.body) });
  return ApiResponse.success(res, 'User updated', { user });
});

const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ApiError(404, 'User not found'));
  await user.deleteOne();
  await logAdminAction(req.user.id, 'Deleted user', 'user', user._id.toString());
  return ApiResponse.success(res, 'User deleted');
});

const blockUser = asyncHandler(async (req, res, next) => {
  const { reason = '' } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) return next(new ApiError(404, 'User not found'));
  let access = await UserAccess.findOne({ user: user._id });
  if (!access) access = await UserAccess.create({ user: user._id, isBlocked: true, reason, blockedAt: new Date() });
  else { access.isBlocked = true; access.reason = reason; access.blockedAt = new Date(); await access.save(); }
  await logAdminAction(req.user.id, 'Blocked user', 'user', user._id.toString(), { reason });
  return ApiResponse.success(res, 'User blocked', { access });
});

const unblockUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new ApiError(404, 'User not found'));
  const access = await UserAccess.findOne({ user: user._id });
  if (access) { access.isBlocked = false; access.reason = ''; access.blockedAt = null; await access.save(); }
  await logAdminAction(req.user.id, 'Unblocked user', 'user', user._id.toString());
  return ApiResponse.success(res, 'User unblocked');
});

const bulkDeleteProducts = asyncHandler(async (req, res, next) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) return next(new ApiError(400, 'Product IDs are required'));
  await Product.deleteMany({ _id: { $in: ids } });
  await logAdminAction(req.user.id, 'Bulk deleted products', 'product', '', { ids });
  return ApiResponse.success(res, 'Products deleted');
});

const bulkUpdateProducts = asyncHandler(async (req, res, next) => {
  const { ids, updates } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) return next(new ApiError(400, 'Product IDs are required'));
  await Product.updateMany({ _id: { $in: ids } }, updates);
  await logAdminAction(req.user.id, 'Bulk updated products', 'product', '', { ids, updates });
  return ApiResponse.success(res, 'Products updated');
});

const getOrders = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const orders = await Order.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).populate('user');
  return ApiResponse.success(res, 'Orders fetched', { orders, page, limit });
});

const updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return next(new ApiError(404, 'Order not found'));
  order.orderStatus = status;
  await order.save();
  await logAdminAction(req.user.id, 'Updated order status', 'order', order._id.toString(), { status });
  return ApiResponse.success(res, 'Order status updated', { order });
});

const cancelOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) return next(new ApiError(404, 'Order not found'));
  order.orderStatus = 'cancelled';
  await order.save();
  await logAdminAction(req.user.id, 'Cancelled order', 'order', order._id.toString());
  return ApiResponse.success(res, 'Order cancelled', { order });
});

const refundOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) return next(new ApiError(404, 'Order not found'));
  order.paymentStatus = 'refunded';
  await order.save();
  await logAdminAction(req.user.id, 'Refunded order', 'order', order._id.toString());
  return ApiResponse.success(res, 'Order refunded', { order });
});

const getAnalytics = asyncHandler(async (req, res) => {
  const salesGraphData = await Order.aggregate([
    { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, sales: { $sum: '$grandTotal' } } },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  const revenueGraphData = await Order.aggregate([
    { $group: { _id: { day: { $dayOfMonth: '$createdAt' }, month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, revenue: { $sum: '$grandTotal' } } },
    { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } },
  ]);

  const topCategories = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
  ]);

  const topCustomers = await Order.aggregate([
    { $group: { _id: '$user', totalSpent: { $sum: '$grandTotal' } } },
    { $sort: { totalSpent: -1 } },
    { $limit: 5 },
  ]);

  const dailyOrders = await Order.aggregate([{ $group: { _id: { day: { $dayOfMonth: '$createdAt' }, month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } }]);
  const monthlyOrders = await Order.aggregate([{ $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } }]);

  return ApiResponse.success(res, 'Analytics fetched', { salesGraphData, revenueGraphData, topCategories, topCustomers, dailyOrders, monthlyOrders });
});

const getActivityLog = asyncHandler(async (req, res) => {
  const activities = await AdminActivity.find().sort({ createdAt: -1 }).limit(20).populate('admin', 'firstName lastName email');
  return ApiResponse.success(res, 'Admin activity log fetched', { activities });
});

module.exports = {
  getDashboard,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  blockUser,
  unblockUser,
  bulkDeleteProducts,
  bulkUpdateProducts,
  getOrders,
  updateOrderStatus,
  cancelOrder,
  refundOrder,
  getAnalytics,
  getActivityLog,
};
