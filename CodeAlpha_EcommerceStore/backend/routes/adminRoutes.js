const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  getDashboard,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  blockUser,
  unblockUser,
  bulkDeleteProducts,
  bulkUpdateProducts,
  getOrders,
  updateOrderStatus,
  cancelOrder,
  refundOrder,
  getAnalytics,
  getActivityLog,
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect, adminOnly);

router.get('/dashboard', getDashboard);
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.post('/users/:id/block', blockUser);
router.post('/users/:id/unblock', unblockUser);
router.post('/products/bulk-delete', bulkDeleteProducts);
router.post('/products/bulk-update', bulkUpdateProducts);
router.get('/orders', getOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.put('/orders/:id/cancel', cancelOrder);
router.put('/orders/:id/refund', refundOrder);
router.get('/analytics', getAnalytics);
router.get('/activity-log', getActivityLog);

module.exports = router;
