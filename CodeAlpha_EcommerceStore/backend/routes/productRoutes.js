const express = require('express');
const { body } = require('express-validator');
const { validateRequest } = require('../middleware/validationMiddleware');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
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
} = require('../controllers/productController');

const router = express.Router();

router.get('/featured', getFeaturedProducts);
router.get('/trending', getTrendingProducts);
router.get('/best-sellers', getBestSellerProducts);
router.get('/search', searchProducts);
router.get('/related/:id', getRelatedProducts);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post(
  '/',
  protect,
  adminOnly,
  upload.array('images', 5),
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative number'),
    validateRequest,
  ],
  createProduct,
);
router.put('/:id', protect, adminOnly, upload.array('images', 5), updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
