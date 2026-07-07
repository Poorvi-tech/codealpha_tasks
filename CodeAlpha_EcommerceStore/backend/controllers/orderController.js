const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

function generateOrderNumber() {
  return `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function calculateShipping(subtotal) {
  if (subtotal >= 1000) return 0;
  if (subtotal >= 500) return 99;
  return 149;
}

function calculateTax(subtotal) {
  return Math.round(subtotal * 0.18);
}

const placeOrder = asyncHandler(async (req, res, next) => {
  const { shippingAddress, billingAddress, paymentMethod = 'cod', couponCode = '' } = req.body;
  if (!shippingAddress || !billingAddress) return next(new ApiError(400, 'Shipping and billing addresses are required'));

  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
  if (!cart || cart.items.length === 0) return next(new ApiError(400, 'Cart is empty'));

  let subtotal = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
  let shippingCharge = calculateShipping(subtotal);
  let tax = calculateTax(subtotal);
  let discount = 0;
  let appliedCoupon = '';

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
    if (!coupon || !coupon.active) return next(new ApiError(400, 'Invalid or inactive coupon'));
    if (coupon.expiryDate < new Date()) return next(new ApiError(400, 'Coupon expired'));
    if (subtotal < coupon.minimumPurchase) return next(new ApiError(400, 'Minimum purchase not met'));
    if (coupon.usedCount >= coupon.usageLimit) return next(new ApiError(400, 'Coupon usage limit reached'));

    if (coupon.discountType === 'percentage') {
      discount = Math.min((subtotal * coupon.percentage) / 100, coupon.maximumDiscount || Number.MAX_SAFE_INTEGER);
    } else if (coupon.discountType === 'fixed') {
      discount = coupon.fixed;
    }
    appliedCoupon = coupon.code;
    coupon.usedCount += 1;
    await coupon.save();
  }

  for (const item of cart.items) {
    const product = await Product.findById(item.product._id || item.product);
    if (!product) return next(new ApiError(404, 'Product not found'));
    if (product.stock < item.quantity) return next(new ApiError(400, `Insufficient stock for ${product.title}`));
  }

  const orderProducts = cart.items.map(item => ({
    product: item.product._id || item.product,
    title: item.product.title || item.product.name,
    price: item.price,
    quantity: item.quantity,
    subtotal: item.subtotal,
  }));

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: req.user.id,
    products: orderProducts,
    shippingAddress,
    billingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
    orderStatus: 'pending',
    subtotal,
    shippingCharge,
    tax,
    discount,
    coupon: appliedCoupon,
    grandTotal: subtotal + shippingCharge + tax - discount,
    estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    trackingNumber: '',
  });

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id || item.product, { $inc: { stock: -item.quantity } });
  }

  cart.items = [];
  cart.subtotal = 0;
  cart.total = 0;
  await cart.save();

  return ApiResponse.success(res, 'Order placed successfully', { order }, 201);
});

const cancelOrder = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const order = await Order.findById(id);
  if (!order) return next(new ApiError(404, 'Order not found'));
  if (order.user.toString() !== req.user.id) return next(new ApiError(403, 'You can only cancel your own orders'));
  if (order.orderStatus === 'delivered' || order.orderStatus === 'cancelled') return next(new ApiError(400, 'Order cannot be cancelled'));
  order.orderStatus = 'cancelled';
  await order.save();
  return ApiResponse.success(res, 'Order cancelled successfully', { order });
});

const getOrderById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const order = await Order.findById(id);
  if (!order) return next(new ApiError(404, 'Order not found'));
  if (order.user.toString() !== req.user.id && req.user.role !== 'admin') return next(new ApiError(403, 'You can only access your own orders'));
  return ApiResponse.success(res, 'Order fetched successfully', { order });
});

const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  return ApiResponse.success(res, 'Orders fetched successfully', { orders });
});

const trackOrder = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const order = await Order.findById(id);
  if (!order) return next(new ApiError(404, 'Order not found'));
  if (order.user.toString() !== req.user.id && req.user.role !== 'admin') return next(new ApiError(403, 'You can only track your own orders'));
  return ApiResponse.success(res, 'Order tracking info', { order: { orderNumber: order.orderNumber, orderStatus: order.orderStatus, trackingNumber: order.trackingNumber } });
});

module.exports = {
  placeOrder,
  cancelOrder,
  getOrderById,
  getUserOrders,
  trackOrder,
};
