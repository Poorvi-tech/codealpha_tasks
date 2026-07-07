const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { addToWishlist, removeFromWishlist, getWishlist, moveWishlistItemToCart } = require('../controllers/wishlistController');

const router = express.Router();

router.use(protect);
router.get('/', getWishlist);
router.post('/add', addToWishlist);
router.delete('/remove/:productId', removeFromWishlist);
router.post('/move-to-cart/:productId', moveWishlistItemToCart);

module.exports = router;
