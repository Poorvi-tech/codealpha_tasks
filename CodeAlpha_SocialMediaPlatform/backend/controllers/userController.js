const User = require('../models/User');

/**
 * @desc    Follow a user
 * @route   POST /api/users/:id/follow
 * @access  Private
 */
const followUser = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    // Cannot follow yourself
    if (targetUserId === currentUserId.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot follow yourself'
      });
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already following
    const alreadyFollowing = targetUser.followers.some(
      (id) => id.toString() === currentUserId.toString()
    );

    if (alreadyFollowing) {
      return res.status(400).json({
        success: false,
        message: 'You are already following this user'
      });
    }

    // Add current user to target's followers
    await User.findByIdAndUpdate(targetUserId, {
      $push: { followers: currentUserId }
    });

    // Add target user to current user's following
    await User.findByIdAndUpdate(currentUserId, {
      $push: { following: targetUserId }
    });

    res.status(200).json({
      success: true,
      message: `You are now following @${targetUser.username}`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Unfollow a user
 * @route   POST /api/users/:id/unfollow
 * @access  Private
 */
const unfollowUser = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    // Cannot unfollow yourself
    if (targetUserId === currentUserId.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot unfollow yourself'
      });
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if actually following
    const isFollowing = targetUser.followers.some(
      (id) => id.toString() === currentUserId.toString()
    );

    if (!isFollowing) {
      return res.status(400).json({
        success: false,
        message: 'You are not following this user'
      });
    }

    // Remove current user from target's followers
    await User.findByIdAndUpdate(targetUserId, {
      $pull: { followers: currentUserId }
    });

    // Remove target user from current user's following
    await User.findByIdAndUpdate(currentUserId, {
      $pull: { following: targetUserId }
    });

    res.status(200).json({
      success: true,
      message: `You have unfollowed @${targetUser.username}`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get followers list for a user
 * @route   GET /api/users/:id/followers
 * @access  Public
 */
const getFollowers = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate(
      'followers',
      'name username profileImage bio'
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      count: user.followers.length,
      data: user.followers
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get following list for a user
 * @route   GET /api/users/:id/following
 * @access  Public
 */
const getFollowing = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate(
      'following',
      'name username profileImage bio'
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      count: user.following.length,
      data: user.following
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search users by name or username
 * @route   GET /api/users/search?q=keyword
 * @access  Public
 */
const searchUsers = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a search query (q)'
      });
    }

    const users = await User.find({
      $or: [
        { name: { $regex: q.trim(), $options: 'i' } },
        { username: { $regex: q.trim(), $options: 'i' } }
      ]
    })
      .select('name username profileImage bio followers following')
      .limit(20);

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a user's public profile by ID
 * @route   GET /api/users/:id
 * @access  Public
 */
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('followers', 'name username profileImage')
      .populate('following', 'name username profileImage');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  searchUsers,
  getUserProfile
};
