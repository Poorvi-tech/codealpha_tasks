const Post = require('../models/Post');

/**
 * @desc    Like a post
 * @route   POST /api/posts/:id/like
 * @access  Private
 */
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user already liked this post
    const alreadyLiked = post.likes.some(
      (userId) => userId.toString() === req.user._id.toString()
    );

    if (alreadyLiked) {
      return res.status(400).json({
        success: false,
        message: 'You have already liked this post'
      });
    }

    // Add user to likes array
    post.likes.push(req.user._id);
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Post liked successfully',
      data: {
        likesCount: post.likes.length,
        liked: true
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Unlike a post
 * @route   POST /api/posts/:id/unlike
 * @access  Private
 */
const unlikePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user has liked this post
    const likeIndex = post.likes.findIndex(
      (userId) => userId.toString() === req.user._id.toString()
    );

    if (likeIndex === -1) {
      return res.status(400).json({
        success: false,
        message: 'You have not liked this post yet'
      });
    }

    // Remove user from likes array
    post.likes.splice(likeIndex, 1);
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Post unliked successfully',
      data: {
        likesCount: post.likes.length,
        liked: false
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  likePost,
  unlikePost
};
