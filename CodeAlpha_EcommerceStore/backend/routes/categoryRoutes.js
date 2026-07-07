const express = require('express');
const { body } = require('express-validator');
const { validateRequest } = require('../middleware/validationMiddleware');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
} = require('../controllers/categoryController');

const router = express.Router();

router.get('/', getAllCategories);
router.get('/:id', getCategoryById);
router.post(
  '/',
  protect,
  adminOnly,
  [
    body('name').notEmpty().withMessage('Category name is required'),
    validateRequest,
  ],
  createCategory,
);
router.put('/:id', protect, adminOnly, updateCategory);
router.delete('/:id', protect, adminOnly, deleteCategory);

module.exports = router;
