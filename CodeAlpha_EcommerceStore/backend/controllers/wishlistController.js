const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

async function getOrCreateWishlist(userId) {
  let wishlist = await Wishlist.findOne({ user: userId });
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: userId, products: [] });
  }
  return wishlist;
}

const addToWishlist = asyncHandler(async (req, res, next) => {
  const { productId } = req.body;
  if (!productId) return next(new ApiError(400, 'Product ID is required'));

  const product = await Product.findById(productId);
  if (!product) return next(new ApiError(404, 'Product not found'));

  const wishlist = await getOrCreateWishlist(req.user.id);
  if (!wishlist.products.some(id => id.toString() === productId)) {
    wishlist.products.push(product._id);
    await wishlist.save();
  }

  return ApiResponse.success(res, 'Item added to wishlist', { wishlist });
});

const removeFromWishlist = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;
  const wishlist = await getOrCreateWishlist(req.user.id);
  wishlist.products = wishlist.products.filter(id => id.toString() !== productId);
  await wishlist.save();
  return ApiResponse.success(res, 'Item removed from wishlist', { wishlist });
});

const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await getOrCreateWishlist(req.user.id);
  await wishlist.populate('products');
  return ApiResponse.success(res, 'Wishlist fetched', { wishlist });
});

const moveWishlistItemToCart = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;
  const wishlist = await getOrCreateWishlist(req.user.id);
  wishlist.products = wishlist.products.filter(id => id.toString() !== productId);
  await wishlist.save();

  const Cart = require('../models/Cart');
  const cart = await Cart.findOne({ user: req.user.id }) || await Cart.create({ user: req.user.id, items: [] });
  const product = await Product.findById(productId);
  if (!product) return next(new ApiError(404, 'Product not found'));
  if (product.stock < 1) return next(new ApiError(400, 'Insufficient stock'));

  const existing = cart.items.find(item => item.product.toString() === productId);
  if (existing) {
    existing.quantity += 1;
    existing.subtotal = existing.quantity * existing.price;
  } else {
    cart.items.push({ product: product._id, quantity: 1, price: product.price, subtotal: product.price });
  }

  await cart.save();
  return ApiResponse.success(res, 'Wishlist item moved to cart', { cart, wishlist });
});

module.exports = {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  moveWishlistItemToCart,
};
