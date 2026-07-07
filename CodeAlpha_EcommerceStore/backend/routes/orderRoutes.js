const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { placeOrder, cancelOrder, getOrderById, getUserOrders, trackOrder } = require('../controllers/orderController');

const router = express.Router();

router.use(protect);
router.post('/place', placeOrder);
router.put('/cancel/:id', cancelOrder);
router.get('/track/:id', trackOrder);
router.get('/:id', getOrderById);
router.get('/', getUserOrders);

module.exports = router;
