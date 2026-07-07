const express = require('express');
const router = express.Router();
const {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  searchUsers,
  getUserProfile
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// Search must be defined BEFORE /:id to avoid conflict
router.get('/search', searchUsers);

// Public profile
router.get('/:id', getUserProfile);

// Follow system (Protected)
router.post('/:id/follow', protect, followUser);
router.post('/:id/unfollow', protect, unfollowUser);

// Follower/Following lists (Public)
router.get('/:id/followers', getFollowers);
router.get('/:id/following', getFollowing);

module.exports = router;
