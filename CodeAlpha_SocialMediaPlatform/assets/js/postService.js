/**
 * CodeAlpha Social Media Platform - Post Service
 * Handles posts, feed, likes, and comments.
 */

class PostService {
  /**
   * Get all posts (feed)
   */
  static async getFeed(page = 1, limit = 20) {
    const response = await window.API.get(`/posts?page=${page}&limit=${limit}`);
    return response;
  }

  /**
   * Get a single post by ID
   */
  static async getPost(postId) {
    const response = await window.API.get(`/posts/${postId}`);
    return response.data;
  }

  /**
   * Get posts by a specific user
   */
  static async getUserPosts(userId) {
    const response = await window.API.get(`/posts/user/${userId}`);
    return response.data;
  }

  /**
   * Create a new post
   */
  static async createPost(formData) {
    const response = await window.API.post('/posts', formData);
    return response.data;
  }

  /**
   * Delete a post
   */
  static async deletePost(postId) {
    const response = await window.API.delete(`/posts/${postId}`);
    return response.success;
  }

  /**
   * Like a post
   */
  static async likePost(postId) {
    const response = await window.API.post(`/posts/${postId}/like`);
    return response.data;
  }

  /**
   * Unlike a post
   */
  static async unlikePost(postId) {
    const response = await window.API.post(`/posts/${postId}/unlike`);
    return response.data;
  }

  /**
   * Get comments for a post
   */
  static async getComments(postId) {
    const response = await window.API.get(`/comments/${postId}`);
    return response.data;
  }

  /**
   * Add a comment to a post
   */
  static async addComment(postId, commentText) {
    const response = await window.API.post(`/comments/${postId}`, { comment: commentText });
    return response.data;
  }

  /**
   * Delete a comment
   */
  static async deleteComment(commentId) {
    const response = await window.API.delete(`/comments/${commentId}`);
    return response.success;
  }

  /**
   * Search posts
   */
  static async searchPosts(query) {
    const response = await window.API.get(`/posts/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }
}

window.postService = PostService;
