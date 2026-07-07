const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema(
  {
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: [true, 'A comment must belong to a post']
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'A comment must belong to a user']
    },
    comment: {
      type: String,
      required: [true, 'Please add a comment text'],
      trim: true,
      maxlength: [500, 'Comment text cannot exceed 500 characters']
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false } // Only track createdAt for Comments as requested
  }
);

module.exports = mongoose.model('Comment', CommentSchema);
