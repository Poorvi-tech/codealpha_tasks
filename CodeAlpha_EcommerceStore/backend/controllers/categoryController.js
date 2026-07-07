const Category = require('../models/Category');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createCategory = asyncHandler(async (req, res, next) => {
  const { name, description, status, image } = req.body;

  if (!name) {
    return next(new ApiError(400, 'Category name is required'));
  }

  const slug = (name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
  const category = await Category.create({ name, slug, description, status, image });
  return ApiResponse.success(res, 'Category created successfully', { category }, 201);
});

const updateCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await Category.findById(id);
  if (!category) return next(new ApiError(404, 'Category not found'));

  const updates = req.body;
  if (updates.name) {
    category.name = updates.name;
    category.slug = updates.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
  }
  if (updates.description !== undefined) category.description = updates.description;
  if (updates.status) category.status = updates.status;
  if (updates.image !== undefined) category.image = updates.image;

  await category.save();
  return ApiResponse.success(res, 'Category updated successfully', { category });
});

const deleteCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await Category.findById(id);
  if (!category) return next(new ApiError(404, 'Category not found'));

  await category.deleteOne();
  return ApiResponse.success(res, 'Category deleted successfully');
});

const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ status: 'active' }).sort({ createdAt: -1 });
  return ApiResponse.success(res, 'Categories fetched successfully', { categories });
});

const getCategoryById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await Category.findById(id);
  if (!category) return next(new ApiError(404, 'Category not found'));
  return ApiResponse.success(res, 'Category fetched successfully', { category });
});

module.exports = {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
};
