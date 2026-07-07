const Coupon = require('../models/Coupon');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createCoupon = asyncHandler(async (req, res, next) => {
  const payload = req.body;
  if (!payload.code) return next(new ApiError(400, 'Coupon code is required'));
  const coupon = await Coupon.create(payload);
  return ApiResponse.success(res, 'Coupon created successfully', { coupon }, 201);
});

const updateCoupon = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const coupon = await Coupon.findById(id);
  if (!coupon) return next(new ApiError(404, 'Coupon not found'));
  Object.assign(coupon, req.body);
  await coupon.save();
  return ApiResponse.success(res, 'Coupon updated successfully', { coupon });
});

const deleteCoupon = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const coupon = await Coupon.findById(id);
  if (!coupon) return next(new ApiError(404, 'Coupon not found'));
  await coupon.deleteOne();
  return ApiResponse.success(res, 'Coupon deleted successfully');
});

const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({ active: true }).sort({ createdAt: -1 });
  return ApiResponse.success(res, 'Coupons fetched successfully', { coupons });
});

const applyCoupon = asyncHandler(async (req, res, next) => {
  const { code, subtotal } = req.body;
  if (!code) return next(new ApiError(400, 'Coupon code is required'));
  const coupon = await Coupon.findOne({ code: code.toUpperCase() });
  if (!coupon) return next(new ApiError(404, 'Coupon not found'));
  if (!coupon.active) return next(new ApiError(400, 'Coupon is inactive'));
  if (coupon.expiryDate < new Date()) return next(new ApiError(400, 'Coupon expired'));
  if (Number(subtotal) < coupon.minimumPurchase) return next(new ApiError(400, 'Minimum purchase not met'));
  if (coupon.usedCount >= coupon.usageLimit) return next(new ApiError(400, 'Coupon usage limit reached'));

  let discountValue = 0;
  if (coupon.discountType === 'percentage') {
    discountValue = Math.min((Number(subtotal) * coupon.percentage) / 100, coupon.maximumDiscount || Number.MAX_SAFE_INTEGER);
  } else if (coupon.discountType === 'fixed') {
    discountValue = coupon.fixed;
  }

  coupon.usedCount += 1;
  await coupon.save();
  return ApiResponse.success(res, 'Coupon applied successfully', { coupon, discountValue });
});

module.exports = {
  createCoupon,
  updateCoupon,
  deleteCoupon,
  getCoupons,
  applyCoupon,
};
