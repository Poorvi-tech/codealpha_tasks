const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { addToCart, removeFromCart, updateQuantity, clearCart, getCart } = require('../controllers/cartController');

const router = express.Router();

router.use(protect);
router.get('/', getCart);
router.post('/add', addToCart);
router.delete('/remove/:productId', removeFromCart);
router.put('/update/:productId', updateQuantity);
router.delete('/clear', clearCart);

module.exports = router;
