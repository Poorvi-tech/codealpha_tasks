const Comment = require('../models/Comment');
const Post = require('../models/Post');

/**
 * @desc    Add a comment to a post
 * @route   POST /api/comments/:postId
 * @access  Private
 */
const addComment = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const comment = await Comment.create({
      post: req.params.postId,
      user: req.user._id,
      comment: req.body.comment
    });

    // Increment commentsCount on the post
    await Post.findByIdAndUpdate(req.params.postId, {
      $inc: { commentsCount: 1 }
    });

    // Populate user info before returning
    const populatedComment = await Comment.findById(comment._id).populate(
      'user',
      'name username profileImage'
    );

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: populatedComment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a comment (owner or post author only)
 * @route   DELETE /api/comments/:id
 * @access  Private
 */
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }

    // Get the parent post to check if requester is the post author
    const post = await Post.findById(comment.post);

    // Authorization: only the comment owner or the post author can delete
    const isCommentOwner = comment.user.toString() === req.user._id.toString();
    const isPostAuthor = post && post.user.toString() === req.user._id.toString();

    if (!isCommentOwner && !isPostAuthor) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment'
      });
    }

    await Comment.findByIdAndDelete(comment._id);

    // Decrement commentsCount on the post
    if (post) {
      await Post.findByIdAndUpdate(comment.post, {
        $inc: { commentsCount: -1 }
      });
    }

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all comments for a post
 * @route   GET /api/comments/:postId
 * @access  Public
 */
const getComments = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const comments = await Comment.find({ post: req.params.postId })
      .populate('user', 'name username profileImage')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addComment,
  deleteComment,
  getComments
};
