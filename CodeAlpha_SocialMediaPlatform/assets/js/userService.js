/**
 * CodeAlpha Social Media Platform - User Service
 * Handles user profiles, follow system, and search.
 */

class UserService {
  /**
   * Get public profile of a user
   */
  static async getUserProfile(userId) {
    const response = await window.API.get(`/users/${userId}`);
    return response.data;
  }

  /**
   * Follow a user
   */
  static async followUser(userId) {
    const response = await window.API.post(`/users/${userId}/follow`);
    return response.success;
  }

  /**
   * Unfollow a user
   */
  static async unfollowUser(userId) {
    const response = await window.API.post(`/users/${userId}/unfollow`);
    return response.success;
  }

  /**
   * Get user's followers
   */
  static async getFollowers(userId) {
    const response = await window.API.get(`/users/${userId}/followers`);
    return response.data;
  }

  /**
   * Get users followed by a user
   */
  static async getFollowing(userId) {
    const response = await window.API.get(`/users/${userId}/following`);
    return response.data;
  }

  /**
   * Search users by name or username
   */
  static async searchUsers(query) {
    const response = await window.API.get(`/users/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }
}

window.userService = UserService;
