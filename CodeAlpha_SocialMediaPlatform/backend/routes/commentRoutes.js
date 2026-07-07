const express = require('express');
const router = express.Router();
const {
  addComment,
  deleteComment,
  getComments
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');
const { validate, commentRules } = require('../middleware/validator');

// Get comments for a post (Public)
router.get('/:postId', getComments);

// Add comment to a post (Protected)
router.post('/:postId', protect, commentRules, validate, addComment);

// Delete a comment (Protected)
router.delete('/:id', protect, deleteComment);

module.exports = router;
