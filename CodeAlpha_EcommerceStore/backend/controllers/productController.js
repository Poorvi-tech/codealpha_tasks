const Product = require('../models/Product');
const Category = require('../models/Category');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

function buildProductSlug(title) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
}

const createProduct = asyncHandler(async (req, res, next) => {
  const payload = req.body;
  if (!payload.title || !payload.category || !payload.price || payload.stock === undefined) {
    return next(new ApiError(400, 'Title, category, price, and stock are required'));
  }

  const category = await Category.findById(payload.category);
  if (!category) return next(new ApiError(404, 'Category not found'));

  const slug = payload.slug || buildProductSlug(payload.title);
  const product = await Product.create({
    ...payload,
    slug,
    createdBy: req.user?.id || null,
    updatedBy: req.user?.id || null,
    images: req.files?.map(file => `/uploads/products/${file.filename}`) || payload.images || [],
    thumbnail: req.files?.[0] ? `/uploads/products/${req.files[0].filename}` : payload.thumbnail || '',
  });

  return ApiResponse.success(res, 'Product created successfully', { product }, 201);
});

const updateProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product) return next(new ApiError(404, 'Product not found'));

  const updates = req.body;
  Object.keys(updates).forEach((key) => {
    if (key !== 'images' && key !== 'thumbnail') {
      product[key] = updates[key];
    }
  });

  if (updates.slug) product.slug = updates.slug;
  if (updates.title) product.slug = buildProductSlug(updates.title);
  if (req.files?.length) {
    product.images = req.files.map(file => `/uploads/products/${file.filename}`);
    product.thumbnail = product.images[0];
  }
  if (updates.images) product.images = updates.images;
  if (updates.thumbnail) product.thumbnail = updates.thumbnail;

  product.updatedBy = req.user?.id || null;
  await product.save();
  return ApiResponse.success(res, 'Product updated successfully', { product });
});

const deleteProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product) return next(new ApiError(404, 'Product not found'));
  await product.deleteOne();
  return ApiResponse.success(res, 'Product deleted successfully');
});

const getProductById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id).populate('category');
  if (!product) return next(new ApiError(404, 'Product not found'));
  return ApiResponse.success(res, 'Product fetched successfully', { product });
});

const getAllProducts = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 12,
    category,
    brand,
    minPrice,
    maxPrice,
    rating,
    available,
    discount,
    featured,
    trending,
    bestSeller,
    sort = 'newest',
    search,
  } = req.query;

  const query = { status: 'published' };
  if (category) query.category = category;
  if (brand) query.brand = new RegExp(brand, 'i');
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }
  if (rating) query.rating = { $gte: Number(rating) };
  if (available !== undefined) query.stock = { $gt: 0 };
  if (discount) query.discount = { $gte: Number(discount) };
  if (featured !== undefined) query.featured = featured === 'true';
  if (trending !== undefined) query.trending = trending === 'true';
  if (bestSeller !== undefined) query.bestSeller = bestSeller === 'true';
  if (search) query.$or = [
    { title: new RegExp(search, 'i') },
    { brand: new RegExp(search, 'i') },
    { tags: { $in: [new RegExp(search, 'i')] } },
  ];

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    'price-low': { price: 1 },
    'price-high': { price: -1 },
    rating: { rating: -1 },
    popularity: { reviewsCount: -1 },
  };

  const totalProducts = await Product.countDocuments(query);
  const products = await Product.find(query)
    .populate('category')
    .sort(sortOptions[sort] || sortOptions.newest)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  return ApiResponse.success(res, 'Products fetched successfully', {
    products,
    page: Number(page),
    limit: Number(limit),
    totalProducts,
    totalPages: Math.ceil(totalProducts / Number(limit)),
  });
});

const searchProducts = asyncHandler(async (req, res) => {
  const { q } = req.query;
  const products = await Product.find({ title: new RegExp(q, 'i'), status: 'published' }).populate('category').limit(10);
  return ApiResponse.success(res, 'Products matching search', { products });
});

const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true, status: 'published' }).limit(8).populate('category');
  return ApiResponse.success(res, 'Featured products fetched', { products });
});

const getTrendingProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ trending: true, status: 'published' }).limit(8).populate('category');
  return ApiResponse.success(res, 'Trending products fetched', { products });
});

const getBestSellerProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ bestSeller: true, status: 'published' }).limit(8).populate('category');
  return ApiResponse.success(res, 'Best seller products fetched', { products });
});

const getRelatedProducts = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product) return next(new ApiError(404, 'Product not found'));
  const related = await Product.find({ category: product.category, _id: { $ne: id }, status: 'published' }).limit(4).populate('category');
  return ApiResponse.success(res, 'Related products fetched', { products: related });
});

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  getProductById,
  getAllProducts,
  searchProducts,
  getFeaturedProducts,
  getTrendingProducts,
  getBestSellerProducts,
  getRelatedProducts,
};
