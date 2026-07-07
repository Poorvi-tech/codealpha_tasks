const express = require('express');
const { body } = require('express-validator');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validationMiddleware');
const { createCoupon, updateCoupon, deleteCoupon, getCoupons, applyCoupon } = require('../controllers/couponController');

const router = express.Router();

router.get('/', getCoupons);
router.post('/apply', protect, applyCoupon);
router.post('/', protect, adminOnly, [body('code').notEmpty().withMessage('Coupon code is required'), body('discountType').isIn(['percentage', 'fixed']).withMessage('Invalid discount type'), validateRequest], createCoupon);
router.put('/:id', protect, adminOnly, updateCoupon);
router.delete('/:id', protect, adminOnly, deleteCoupon);

module.exports = router;
