const express = require('express');
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPost,
  updatePost,
  deletePost,
  searchPosts,
  getPostsByUser
} = require('../controllers/postController');
const { likePost, unlikePost } = require('../controllers/likeController');
const { protect } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');
const { validate, postRules } = require('../middleware/validator');

// Search must be defined BEFORE /:id to avoid conflict
router.get('/search', searchPosts);

// Public routes
router.get('/', getAllPosts);
router.get('/:id', getPost);
router.get('/user/:userId', getPostsByUser);

// Protected routes
router.post('/', protect, uploadSingle, postRules, validate, createPost);
router.put('/:id', protect, postRules, validate, updatePost);
router.delete('/:id', protect, deletePost);

// Like routes (Protected)
router.post('/:id/like', protect, likePost);
router.post('/:id/unlike', protect, unlikePost);

module.exports = router;
