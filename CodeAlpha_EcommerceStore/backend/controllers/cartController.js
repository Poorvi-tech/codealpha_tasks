const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
}

const addToCart = asyncHandler(async (req, res, next) => {
  const { productId, quantity = 1 } = req.body;
  if (!productId) return next(new ApiError(400, 'Product ID is required'));
  if (Number(quantity) < 1) return next(new ApiError(400, 'Quantity must be at least 1'));

  const product = await Product.findById(productId);
  if (!product) return next(new ApiError(404, 'Product not found'));
  if (product.stock < Number(quantity)) return next(new ApiError(400, 'Insufficient stock'));

  const cart = await getOrCreateCart(req.user.id);
  const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
  if (itemIndex >= 0) {
    cart.items[itemIndex].quantity += Number(quantity);
    cart.items[itemIndex].subtotal = cart.items[itemIndex].quantity * cart.items[itemIndex].price;
    if (product.stock < cart.items[itemIndex].quantity) return next(new ApiError(400, 'Insufficient stock'));
  } else {
    cart.items.push({
      product: product._id,
      quantity: Number(quantity),
      price: product.price,
      subtotal: Number(quantity) * product.price,
    });
  }

  await cart.save();
  return ApiResponse.success(res, 'Item added to cart', { cart });
});

const removeFromCart = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;
  const cart = await getOrCreateCart(req.user.id);
  cart.items = cart.items.filter(item => item.product.toString() !== productId);
  await cart.save();
  return ApiResponse.success(res, 'Item removed from cart', { cart });
});

const updateQuantity = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;
  const { quantity } = req.body;
  if (!quantity || Number(quantity) < 1) return next(new ApiError(400, 'Quantity must be at least 1'));

  const product = await Product.findById(productId);
  if (!product) return next(new ApiError(404, 'Product not found'));
  if (product.stock < Number(quantity)) return next(new ApiError(400, 'Insufficient stock'));

  const cart = await getOrCreateCart(req.user.id);
  const item = cart.items.find(entry => entry.product.toString() === productId);
  if (!item) return next(new ApiError(404, 'Item not found in cart'));

  item.quantity = Number(quantity);
  item.subtotal = item.quantity * item.price;
  await cart.save();
  return ApiResponse.success(res, 'Cart updated', { cart });
});

const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user.id);
  cart.items = [];
  cart.subtotal = 0;
  cart.total = 0;
  await cart.save();
  return ApiResponse.success(res, 'Cart cleared', { cart });
});

const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user.id);
  await cart.populate('items.product');
  return ApiResponse.success(res, 'Cart fetched', { cart });
});

module.exports = {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCart,
};
