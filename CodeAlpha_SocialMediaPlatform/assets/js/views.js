/**
 * CodeAlpha Social Media Platform - Views Engine
 * Generates HTML string templates for pages and defines inline SVG icons.
 */

// Global Inline SVG Icons Library
const Icons = {
  home: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  homeActive: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  explore: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  exploreActive: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  messages: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  messagesActive: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  notifications: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  notificationsActive: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  create: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  bookmark: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  bookmarkActive: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  settings: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  profile: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  profileActive: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  comment: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  share: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
  sun: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  verified: `<svg class="icon-verified" viewBox="0 0 24 24" fill="currentColor" title="Verified Creator"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`,
  search: `<svg class="icon-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  camera: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  link: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
};

// Render helpers
function makePostElementHTML(post) {
  const isLiked = post.liked ? 'liked' : '';
  const isBookmarked = post.bookmarked ? 'bookmarked' : '';
  const likeIcon = post.liked ? Icons.notificationsActive : Icons.notifications;
  const bookmarkIcon = post.bookmarked ? Icons.bookmarkActive : Icons.bookmark;

  // Render Post Image / Dynamic Canvas
  let mediaHTML = "";
  if (post.image.startsWith("canvas://")) {
    const canvasType = post.image.replace("canvas://", "");
    mediaHTML = `<div class="post-media-container ratio-square">
                  <canvas class="post-canvas-renderer" data-type="${canvasType}"></canvas>
                </div>`;
  } else {
    mediaHTML = `<div class="post-media-container">
                  <img src="${post.image}" alt="Post by ${post.username}" class="post-image" loading="lazy">
                </div>`;
  }

  // Display only first 2 comments
  const visibleComments = post.comments.slice(-2);
  let commentsHTML = visibleComments.map(c => `
    <div class="feed-comment-item">
      <span class="comment-author">${c.username}</span>
      <span class="comment-text">${c.text}</span>
    </div>
  `).join('');

  // Check if post author is verified in dummy suggestions data
  const creator = window.DB.state().suggestedUsers.find(u => u.username === post.username);
  const isVerified = creator ? creator.verified : (post.username === 'pixel_architect' || post.username === 'alice_neon' || post.username === 'aurora_borealis' || post.username === 'travel_bug');

  return `
    <article class="feed-post-card" data-post-id="${post.id}">
      <!-- Post Header -->
      <div class="post-header">
        <a href="#profile/${post.username}" class="post-user-info">
          <div class="avatar-container mini">
            <img src="${post.avatar}" alt="${post.username}">
          </div>
          <div class="user-meta-text">
            <div class="username-wrapper">
              <span class="username-title">${post.username}</span>
              ${isVerified ? Icons.verified : ''}
            </div>
            <span class="post-time">${post.time}</span>
          </div>
        </a>
        <button class="btn-icon post-menu-trigger">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
        </button>
      </div>

      <!-- Post Media -->
      ${mediaHTML}

      <!-- Action Buttons -->
      <div class="post-actions">
        <div class="actions-left">
          <button class="btn-icon btn-like ${isLiked}" title="Like">
            ${likeIcon}
          </button>
          <a href="#post/${post.id}" class="btn-icon btn-comment" title="Comment">
            ${Icons.comment}
          </a>
          <button class="btn-icon btn-share" data-post-id="${post.id}" title="Share Link">
            ${Icons.share}
          </button>
        </div>
        <button class="btn-icon btn-bookmark ${isBookmarked}" title="Bookmark">
          ${bookmarkIcon}
        </button>
      </div>

      <!-- Metrics -->
      <div class="post-metrics">
        <span class="likes-count font-semibold">${post.likes.toLocaleString()} likes</span>
      </div>

      <!-- Caption -->
      <div class="post-caption-box">
        <span class="caption-username font-semibold">${post.username}</span>
        <span class="caption-text">${formatHashtags(post.caption)}</span>
      </div>

      <!-- Mini Comments Area -->
      <div class="post-comments-summary">
        ${post.comments.length > 2 ? `<a href="#post/${post.id}" class="view-all-comments-link">View all ${post.comments.length} comments</a>` : ''}
        <div class="comments-list-tiny">
          ${commentsHTML}
        </div>
      </div>

      <!-- Quick Add Comment -->
      <div class="quick-comment-box">
        <input type="text" placeholder="Add a comment..." class="quick-comment-input">
        <button class="btn-text quick-comment-submit disabled">Post</button>
      </div>
    </article>
  `;
}

function formatHashtags(text) {
  return text.replace(/#(\w+)/g, '<a href="#explore?q=%23$1" class="hashtag-link">#$1</a>');
}

// Views Map Object containing render functions
const Views = {
  
  // 1. Home Feed View
  "#home": async function() {
    const state = await window.DB.state();
    
    // Stories Section (Strictly 10 Stories)
    const mockStories = [
      { username: "Your Story", avatar: state.currentUser.avatar, self: true },
      { username: "alice_neon", avatar: "assets/images/avatar_alice.png", active: true },
      { username: "cyber_junkie", avatar: "assets/images/avatar_alice.png", active: true },
      { username: "aurora_borealis", avatar: "assets/images/avatar_alice.png", active: true },
      { username: "cozy_coder", avatar: "assets/images/avatar_current.png", active: false },
      { username: "space_oddity", avatar: "assets/images/avatar_current.png", active: true },
      { username: "travel_bug", avatar: "assets/images/avatar_alice.png", active: true },
      { username: "foodie_chef", avatar: "assets/images/avatar_alice.png", active: false },
      { username: "fashion_guru", avatar: "assets/images/avatar_alice.png", active: true },
      { username: "animal_lover", avatar: "assets/images/avatar_current.png", active: false }
    ];

    const storiesHTML = mockStories.map((s, index) => `
      <div class="story-circle ${s.active ? 'active-story' : ''} ${s.self ? 'self-story' : ''}" data-story-index="${index}">
        <div class="story-avatar-border">
          <div class="avatar-container">
            <img src="${s.avatar}" alt="${s.username}">
          </div>
        </div>
        <span class="story-username">${s.username}</span>
      </div>
    `).join('');

    // Suggested users sidebar widget
    const suggestionsHTML = state.suggestedUsers.slice(0, 4).map(u => `
      <div class="suggestion-card">
        <a href="#profile/${u.username}" class="suggestion-user">
          <div class="avatar-container mini">
            <img src="${u.avatar}" alt="${u.username}">
          </div>
          <div class="suggestion-info">
            <div class="username-wrapper">
              <span class="suggestion-username font-semibold">${u.username}</span>
              ${u.verified ? Icons.verified : ''}
            </div>
            <span class="suggestion-meta">Suggested for you</span>
          </div>
        </a>
        <button class="btn-text btn-follow-toggle" data-user="${u.username}">
          ${u.following ? "Following" : "Follow"}
        </button>
      </div>
    `).join('');

    // Trending Hashtags sidebar widget
    const trendsHTML = state.hashtags.slice(0, 5).map(h => `
      <a href="#explore?q=${encodeURIComponent(h.name)}" class="trend-item-row">
        <span class="trend-tag font-semibold">${h.name}</span>
        <span class="trend-volume">${h.postsCount} posts</span>
      </a>
    `).join('');

    // Compile feed (18 Posts)
    const postsHTML = state.posts.map(makePostElementHTML).join('');

    return `
      <div class="home-container">
        <!-- Feed Column (Left/Center) -->
        <div class="feed-column">
          
          <!-- Stories Bar -->
          <div class="stories-scroll-box card-blur">
            ${storiesHTML}
          </div>

          <!-- Quick Post Composer Trigger Bar -->
          <div class="quick-compose-trigger card-blur" onclick="window.openCreatePostModal()">
            <div class="avatar-container mini">
              <img src="${state.currentUser.avatar}" alt="You">
            </div>
            <div class="compose-input-placeholder">What's on your mind, Alex?</div>
            <button class="compose-btn-icon">${Icons.create}</button>
          </div>

          <!-- Posts List -->
          <div class="posts-feed-list">
            ${postsHTML}
          </div>
        </div>

        <!-- Widgets Sidebar (Right - Desktop Only) -->
        <aside class="feed-sidebar">
          <!-- Profile Card -->
          <div class="widget-profile-card card-blur">
            <a href="#profile" class="widget-profile-link">
              <div class="avatar-container">
                <img src="${state.currentUser.avatar}" alt="${state.currentUser.username}">
              </div>
              <div class="widget-profile-meta">
                <div class="username-wrapper">
                  <span class="font-semibold text-primary">${state.currentUser.username}</span>
                </div>
                <span class="widget-subtitle">${state.currentUser.name}</span>
              </div>
            </a>
            <button class="btn-text" onclick="window.location.hash = '#settings'">Switch</button>
          </div>

          <!-- Suggested Users -->
          <div class="widget-panel card-blur">
            <div class="widget-header">
              <span class="widget-title font-semibold">Suggested for you</span>
              <a href="#explore" class="widget-see-all">See All</a>
            </div>
            <div class="suggestions-list-box">
              ${suggestionsHTML}
            </div>
          </div>

          <!-- Trending Topics -->
          <div class="widget-panel card-blur">
            <div class="widget-header">
              <span class="widget-title font-semibold">Trending topics</span>
            </div>
            <div class="trends-list-box">
              ${trendsHTML}
            </div>
          </div>

          <!-- Mini footer -->
          <footer class="widget-footer-copyright">
            <p>© 2026 CODEALPHA PLATFORM FRONTEND</p>
            <p>Designed by DeepMind Agentic Coding</p>
          </footer>
        </aside>
      </div>
    `;
  },

  // 2. Login View
  "#login": async function() {
    return `
      <div class="auth-page-container">
        <div class="auth-gradient-bg"></div>
        <div class="auth-card glass-blur">
          <div class="auth-logo-area">
            <span class="logo-txt font-bold">CodeAlpha</span>
            <span class="logo-dot"></span>
          </div>
          <p class="auth-subtitle text-secondary">Threads + Instagram Premium Mock Frontend</p>
          
          <form id="login-form" class="auth-form">
            <div class="form-group-floating">
              <input type="text" id="login-username" class="form-input" placeholder=" " required value="pixel_architect">
              <label for="login-username">Username or Email</label>
            </div>
            
            <div class="form-group-floating password-group">
              <input type="password" id="login-password" class="form-input" placeholder=" " required value="password123">
              <label for="login-password">Password</label>
              <button type="button" class="btn-password-toggle">Show</button>
            </div>

            <div class="form-options">
              <label class="remember-checkbox">
                <input type="checkbox" checked>
                <span>Remember me</span>
              </label>
              <a href="#404" class="forgot-link">Forgot password?</a>
            </div>

            <div id="login-error-message" class="auth-error-msg hidden"></div>

            <button type="submit" class="btn-primary auth-submit-btn">
              <span>Sign In</span>
              <span class="btn-ripple"></span>
            </button>
          </form>

          <div class="auth-divider">
            <span>or connect with</span>
          </div>

          <div class="social-login-grid">
            <button class="btn-social-mock" onclick="window.DB.login('github_coder', 'demo123'); window.location.hash='#home';">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
              <span>GitHub</span>
            </button>
            <button class="btn-social-mock" onclick="window.DB.login('google_creative', 'demo123'); window.location.hash='#home';">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.99 5.99 0 0 1 8 12.5a5.99 5.99 0 0 1 5.99-6.015c1.5 0 2.87.55 3.93 1.455l3.22-3.21C19.18 2.89 16.3 1.5 13.99 1.5 7.92 1.5 3 6.42 3 12.5s4.92 11 10.99 11c6.33 0 10.51-4.45 10.51-10.7 0-.72-.08-1.26-.23-1.51H12.24z"/></svg>
              <span>Google</span>
            </button>
          </div>

          <p class="auth-footer-txt">
            Don't have an account? <a href="#register" class="auth-accent-link">Sign Up</a>
          </p>
        </div>
      </div>
    `;
  },

  // 3. Register View
  "#register": async function() {
    return `
      <div class="auth-page-container">
        <div class="auth-gradient-bg"></div>
        <div class="auth-card glass-blur">
          <div class="auth-logo-area">
            <span class="logo-txt font-bold">CodeAlpha</span>
            <span class="logo-dot"></span>
          </div>
          <p class="auth-subtitle text-secondary">Join our aesthetic creator ecosystem</p>
          
          <form id="register-form" class="auth-form">
            <div class="form-group-floating">
              <input type="text" id="reg-name" class="form-input" placeholder=" " required>
              <label for="reg-name">Full Name</label>
            </div>
            
            <div class="form-group-floating">
              <input type="email" id="reg-email" class="form-input" placeholder=" " required>
              <label for="reg-email">Email Address</label>
            </div>

            <div class="form-group-floating">
              <input type="text" id="reg-username" class="form-input" placeholder=" " required>
              <label for="reg-username">Username</label>
            </div>
            
            <div class="form-group-floating password-group">
              <input type="password" id="reg-password" class="form-input" placeholder=" " required minlength="6">
              <label for="reg-password">Password (min 6 chars)</label>
              <button type="button" class="btn-password-toggle">Show</button>
            </div>

            <label class="terms-label">
              <input type="checkbox" required checked>
              <span>I agree to the Mock Platform Terms & Guidelines</span>
            </label>

            <div id="register-error-message" class="auth-error-msg hidden"></div>

            <button type="submit" class="btn-primary auth-submit-btn">
              <span>Create Account</span>
              <span class="btn-ripple"></span>
            </button>
          </form>

          <p class="auth-footer-txt">
            Already have an account? <a href="#login" class="auth-accent-link">Sign In</a>
          </p>
        </div>
      </div>
    `;
  },

  // 4. Profile View (Including Professional Cover Image Header)
  "#profile": async function(params) {
    const state = await window.DB.state();
    const isCurrentUser = !params.username || params.username === state.currentUser.username;
    
    let userObj = state.currentUser;
    if (!isCurrentUser) {
      const found = state.suggestedUsers.find(u => u.username === params.username);
      if (found) {
        userObj = {
          username: found.username,
          name: found.name,
          bio: `Visual creator. Curating premium posts under @${found.username}. Check out my gallery! 📸`,
          website: `https://codealpha.dev/${found.username}`,
          avatar: found.avatar,
          cover: "canvas://profile-cover", // Cover canvas logic
          postsCount: state.posts.filter(p => p.username === found.username).length,
          followersCount: found.following ? 1025 : 1024,
          followingCount: 382,
          theme: "dark"
        };
      } else {
        userObj = {
          username: params.username,
          name: params.username.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
          bio: `Welcome to my profile space! Designer and coder. 💻📱`,
          website: "",
          avatar: "assets/images/avatar_alice.png",
          cover: "canvas://profile-cover",
          postsCount: state.posts.filter(p => p.username === params.username).length,
          followersCount: 52,
          followingCount: 94,
          theme: "dark"
        };
      }
    }

    // Filter user's posts
    const userPosts = state.posts.filter(p => p.username === userObj.username);
    const savedPosts = state.posts.filter(p => p.bookmarked);

    // Profile Posts Grid HTML helper
    const makeGridHTML = (postsList) => {
      if (postsList.length === 0) {
        return `
          <div class="empty-profile-state">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><rect width="6" height="6" x="9" y="9" rx="1"/></svg>
            <p class="font-semibold">No Posts Yet</p>
          </div>
        `;
      }
      return `
        <div class="profile-posts-grid">
          ${postsList.map(p => {
            let mediaHTML = "";
            if (p.image.startsWith("canvas://")) {
              const cType = p.image.replace("canvas://", "");
              mediaHTML = `<canvas class="post-canvas-renderer profile-grid-canvas" data-type="${cType}"></canvas>`;
            } else {
              mediaHTML = `<img src="${p.image}" alt="Post Grid" loading="lazy">`;
            }

            return `
              <a href="#post/${p.id}" class="grid-post-card">
                <div class="grid-media-wrapper">
                  ${mediaHTML}
                </div>
                <div class="grid-overlay">
                  <div class="grid-metric-item">
                    ${Icons.notificationsActive}
                    <span>${p.likes}</span>
                  </div>
                  <div class="grid-metric-item">
                    ${Icons.comment}
                    <span>${p.comments.length}</span>
                  </div>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      `;
    };

    const isVerified = userObj.username === 'pixel_architect' || userObj.username === 'alice_neon' || userObj.username === 'aurora_borealis' || userObj.username === 'travel_bug' || userObj.username === 'foodie_chef' || userObj.username === 'fashion_guru';
    const followText = (!isCurrentUser && state.suggestedUsers.find(u => u.username === userObj.username)?.following) ? "Following" : "Follow";
    const followClass = followText === "Following" ? "btn-secondary" : "btn-primary";

    return `
      <div class="profile-container">
        <!-- Professional Cover Header Card -->
        <header class="profile-header-info card-blur">
          
          <!-- Cover Frame -->
          <div class="profile-cover-frame">
            <canvas class="post-canvas-renderer profile-cover-canvas" data-type="profile-cover"></canvas>
          </div>

          <!-- Profile Details row with negative margin overlap -->
          <div class="profile-info-content">
            <div class="profile-avatar-row">
              <div class="avatar-container large">
                <img src="${userObj.avatar}" alt="${userObj.username}">
              </div>
              <div class="profile-stats-summary-mobile">
                <div class="stat-bubble">
                  <span class="stat-val font-bold">${userObj.postsCount}</span>
                  <span class="stat-lbl">posts</span>
                </div>
                <div class="stat-bubble">
                  <span class="stat-val font-bold">${userObj.followersCount}</span>
                  <span class="stat-lbl">followers</span>
                </div>
                <div class="stat-bubble">
                  <span class="stat-val font-bold">${userObj.followingCount}</span>
                  <span class="stat-lbl">following</span>
                </div>
              </div>
            </div>

            <div class="profile-meta-row">
              <div class="profile-title-bar">
                <div class="username-wrapper">
                  <h1 class="profile-username font-semibold">${userObj.username}</h1>
                  ${isVerified ? Icons.verified : ''}
                </div>
                
                <div class="profile-action-buttons">
                  ${isCurrentUser ? `
                    <a href="#edit-profile" class="btn-secondary font-semibold">Edit Profile</a>
                    <a href="#settings" class="btn-icon-secondary" title="Settings">${Icons.settings}</a>
                  ` : `
                    <button class="btn-profile-follow ${followClass} font-semibold" data-user="${userObj.username}">${followText}</button>
                    <a href="#messages/${userObj.username}" class="btn-secondary font-semibold">Message</a>
                  `}
                </div>
              </div>

              <!-- Stats (Desktop) -->
              <div class="profile-stats-summary-desktop">
                <span class="stat-txt"><strong class="text-primary font-bold">${userObj.postsCount}</strong> posts</span>
                <span class="stat-txt"><strong class="text-primary font-bold">${userObj.followersCount}</strong> followers</span>
                <span class="stat-txt"><strong class="text-primary font-bold">${userObj.followingCount}</strong> following</span>
              </div>

              <!-- Bio -->
              <div class="profile-bio-box">
                <p class="profile-fullname font-semibold">${userObj.name}</p>
                <p class="profile-bio-text">${userObj.bio}</p>
                ${userObj.website ? `<a href="${userObj.website}" target="_blank" class="profile-website-link">${Icons.link} <span>${userObj.website.replace('https://', '')}</span></a>` : ''}
              </div>
            </div>
          </div>
        </header>

        <!-- Profile Tabs -->
        <div class="profile-tabs-nav card-blur">
          <button class="tab-btn active" data-tab="posts">
            <span>Posts</span>
          </button>
          ${isCurrentUser ? `
            <button class="tab-btn" data-tab="saved">
              <span>Saved Posts</span>
            </button>
          ` : ''}
        </div>

        <!-- Tabs Content Areas -->
        <div id="profile-tab-content-posts" class="tab-content active">
          ${makeGridHTML(userPosts)}
        </div>
        
        ${isCurrentUser ? `
          <div id="profile-tab-content-saved" class="tab-content hidden">
            ${makeGridHTML(savedPosts)}
          </div>
        ` : ''}
      </div>
    `;
  },

  // 5. Edit Profile View
  "#edit-profile": async function() {
    const user = await window.DB.getCurrentUser();
    return `
      <div class="edit-profile-container card-blur">
        <h2 class="section-title font-semibold">Edit Profile</h2>
        <p class="section-subtitle text-secondary">Update your public profile card properties</p>
        
        <div class="edit-photo-panel">
          <div class="avatar-container large">
            <img id="edit-avatar-preview" src="${user.avatar}" alt="Preview">
          </div>
          <div class="photo-controls">
            <span class="photo-title font-semibold">Profile Picture</span>
            <span class="photo-meta">We recommend square images, max 1MB.</span>
            <div class="photo-btn-row">
              <label class="btn-primary-mini cursor-pointer">
                <span>Upload New</span>
                <input type="file" id="edit-avatar-input" accept="image/*" class="hidden">
              </label>
              <button id="edit-avatar-remove" class="btn-text-danger">Remove</button>
            </div>
          </div>
        </div>

        <form id="edit-profile-form" class="edit-profile-form">
          <div class="form-group">
            <label for="edit-name" class="form-label font-semibold">Display Name</label>
            <input type="text" id="edit-name" class="form-input" value="${user.name}" required>
          </div>

          <div class="form-group">
            <label for="edit-bio" class="form-label font-semibold">Biography</label>
            <textarea id="edit-bio" class="form-textarea" rows="4" maxlength="150" placeholder="Tell us about yourself...">${user.bio}</textarea>
            <span class="char-counter"><span id="bio-char-count">${user.bio.length}</span>/150</span>
          </div>

          <div class="form-group">
            <label for="edit-website" class="form-label font-semibold">Website</label>
            <input type="url" id="edit-website" class="form-input" value="${user.website}" placeholder="https://yourwebsite.com">
          </div>

          <div class="edit-form-actions">
            <button type="button" class="btn-secondary" onclick="window.history.back()">Cancel</button>
            <button type="submit" class="btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    `;
  },

  // 6. Single Post View
  "#post/:id"(params) {
    const post = await window.DB.getPost(params.id);
    if (!post) {
      return this["#404"]();
    }

    const isLiked = post.liked ? 'liked' : '';
    const isBookmarked = post.bookmarked ? 'bookmarked' : '';
    const likeIcon = post.liked ? Icons.notificationsActive : Icons.notifications;
    const bookmarkIcon = post.bookmarked ? Icons.bookmarkActive : Icons.bookmark;

    let mediaHTML = "";
    if (post.image.startsWith("canvas://")) {
      const canvasType = post.image.replace("canvas://", "");
      mediaHTML = `<canvas class="post-canvas-renderer" data-type="${canvasType}"></canvas>`;
    } else {
      mediaHTML = `<img src="${post.image}" alt="Post detail" class="single-post-image">`;
    }

    // Comment lists
    const commentsListHTML = post.comments.map(c => `
      <div class="detail-comment-item">
        <div class="avatar-container mini">
          <img src="${c.avatar || 'assets/images/avatar_alice.png'}" alt="${c.username}">
        </div>
        <div class="comment-bubble">
          <div class="comment-header-row">
            <span class="comment-author font-semibold">${c.username}</span>
            <span class="comment-time">${c.time || '1h ago'}</span>
          </div>
          <p class="comment-text-content">${c.text}</p>
        </div>
      </div>
    `).join('');

    const creator = window.DB.state().suggestedUsers.find(u => u.username === post.username);
    const isVerified = creator ? creator.verified : (post.username === 'pixel_architect' || post.username === 'alice_neon' || post.username === 'aurora_borealis' || post.username === 'travel_bug');

    return `
      <div class="single-post-detail-container card-blur">
        
        <!-- Back button (mobile) -->
        <div class="post-detail-mobile-header">
          <button class="btn-icon" onclick="window.history.back()">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <span class="font-semibold">Post Details</span>
          <div></div>
        </div>

        <div class="post-details-split-grid">
          <!-- Left Column (Media) -->
          <div class="post-details-media-pane">
            ${mediaHTML}
          </div>

          <!-- Right Column (Meta & Comments) -->
          <div class="post-details-text-pane">
            <!-- Header Author Info -->
            <div class="post-detail-author-row">
              <a href="#profile/${post.username}" class="author-link">
                <div class="avatar-container mini">
                  <img src="${post.avatar}" alt="${post.username}">
                </div>
                <div class="author-meta-block">
                  <div class="username-wrapper">
                    <span class="font-semibold text-primary">${post.username}</span>
                    ${isVerified ? Icons.verified : ''}
                  </div>
                  <span class="post-time">${post.time}</span>
                </div>
              </a>
              <button class="btn-icon post-menu-trigger">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
              </button>
            </div>

            <!-- Scrollable Comments Area -->
            <div class="comments-scroll-area">
              <div class="detail-comment-item original-caption">
                <div class="avatar-container mini">
                  <img src="${post.avatar}" alt="${post.username}">
                </div>
                <div class="comment-bubble">
                  <span class="comment-author font-semibold">${post.username}</span>
                  <p class="comment-text-content">${formatHashtags(post.caption)}</p>
                </div>
              </div>
              
              <div class="comments-dynamic-list">
                ${commentsListHTML}
              </div>
            </div>

            <!-- Metrics Actions Panel -->
            <div class="details-metrics-panel">
              <div class="post-actions">
                <div class="actions-left">
                  <button class="btn-icon btn-like ${isLiked}" data-post-id="${post.id}">
                    ${likeIcon}
                  </button>
                  <button class="btn-icon btn-comment-focus" onclick="document.querySelector('.detail-comment-input').focus()">
                    ${Icons.comment}
                  </button>
                  <button class="btn-icon btn-share" data-post-id="${post.id}">
                    ${Icons.share}
                  </button>
                </div>
                <button class="btn-icon btn-bookmark ${isBookmarked}" data-post-id="${post.id}">
                  ${bookmarkIcon}
                </button>
              </div>

              <div class="post-metrics">
                <span class="likes-count font-bold">${post.likes.toLocaleString()} likes</span>
                <span class="timestamp-detail text-secondary">${post.time.toUpperCase()}</span>
              </div>
            </div>

            <!-- Comment Input Box -->
            <div class="details-comment-submit-area">
              <input type="text" placeholder="Add a comment..." class="detail-comment-input" data-post-id="${post.id}">
              <button class="btn-text btn-comment-post disabled" data-post-id="${post.id}">Post</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // 7. Messages UI View (With smiley emoji and paperclip SVGs)
  "#messages/:userId"(params) {
    return this["#messages"](params);
  },

  "#messages": async function(params) {
    const state = await window.DB.state();
    const chats = state.chats;
    const activeUserId = params.userId || (chats[0] ? chats[0].id : null);
    const activeChat = activeUserId ? await window.DB.getChat(activeUserId) : null;

    const conversationsHTML = chats.map(c => {
      const lastMsgObj = c.messages[c.messages.length - 1];
      const lastMsgText = lastMsgObj ? lastMsgObj.text : "No messages yet";
      const lastMsgTime = lastMsgObj ? lastMsgObj.time : "";
      const isOnline = c.user.status === "online";
      const isActive = c.id === activeUserId ? "active" : "";

      return `
        <a href="#messages/${c.id}" class="conversation-item-card ${isActive}">
          <div class="avatar-container mini">
            <img src="${c.user.avatar}" alt="${c.user.username}">
            ${isOnline ? `<span class="online-indicator-dot"></span>` : ''}
          </div>
          <div class="conversation-meta-box">
            <div class="meta-row-top">
              <span class="conv-name font-semibold">${c.user.name}</span>
              <span class="conv-time">${lastMsgTime}</span>
            </div>
            <p class="conv-last-msg">${lastMsgText}</p>
          </div>
        </a>
      `;
    }).join('');

    let messagesHTML = "";
    if (activeChat) {
      messagesHTML = activeChat.messages.map(m => {
        const isCurrent = m.sender === "current";
        const bubbleClass = isCurrent ? "message-bubble outgoing" : "message-bubble incoming";
        return `
          <div class="message-row ${isCurrent ? 'row-outgoing' : 'row-incoming'}">
            ${!isCurrent ? `
              <div class="avatar-container super-mini">
                <img src="${activeChat.user.avatar}" alt="contact">
              </div>
            ` : ''}
            <div class="${bubbleClass}">
              <p class="message-text-body">${m.text}</p>
              <span class="message-timestamp">${m.time}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    let chatPaneHTML = "";
    if (activeChat) {
      chatPaneHTML = `
        <!-- Chat Top Bar -->
        <div class="chat-header-top-bar">
          <div class="chat-header-user-card">
            <a href="#messages" class="btn-messages-back btn-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            </a>
            <a href="#profile/${activeChat.user.username}" class="avatar-info-group">
              <div class="avatar-container mini">
                <img src="${activeChat.user.avatar}" alt="${activeChat.user.name}">
                ${activeChat.user.status === 'online' ? '<span class="online-indicator-dot"></span>' : ''}
              </div>
              <div class="user-meta-block">
                <span class="font-semibold text-primary">${activeChat.user.name}</span>
                <span class="user-status text-secondary">${activeChat.user.status === 'online' ? 'Online' : 'Offline'}</span>
              </div>
            </a>
          </div>
          <div class="chat-header-actions">
            <button class="btn-icon" title="Voice Call">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </button>
            <button class="btn-icon" title="Video Call">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>
            </button>
          </div>
        </div>

        <!-- Chat messages view area -->
        <div class="chat-messages-scroll-pane" id="chat-messages-container" data-chat-id="${activeChat.id}">
          ${messagesHTML}
        </div>

        <!-- Input submit panel with smiley face and paperclip SVGs -->
        <div class="chat-input-composer-panel">
          <button class="btn-icon" title="Add Attachment">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
          </button>
          <button class="btn-icon" title="Insert Emoji">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
          </button>
          <input type="text" placeholder="Write a message..." class="chat-message-input-text" data-chat-id="${activeChat.id}">
          <button class="btn-send-message disabled" data-chat-id="${activeChat.id}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      `;
    } else {
      chatPaneHTML = `
        <div class="no-active-chat-fallback">
          <div class="no-chat-icon-shell">
            ${Icons.messages}
          </div>
          <h3 class="font-semibold">Your Messages</h3>
          <p class="text-secondary">Send private photos and messages to a friend or group.</p>
          <button class="btn-primary" onclick="window.location.hash='#explore'">Find Creators</button>
        </div>
      `;
    }

    const showThread = activeUserId ? "show-thread" : "";

    return `
      <div class="messages-layout-split-pane card-blur ${showThread}">
        <!-- Left Inbox List Pane -->
        <div class="inbox-list-pane">
          <div class="inbox-header-row">
            <span class="inbox-title font-bold">Chats</span>
            <button class="btn-icon-secondary" title="New Message">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
          </div>
          <div class="inbox-search-box">
            <span class="inbox-search-icon">${Icons.search}</span>
            <input type="text" placeholder="Search conversations..." class="inbox-search-input">
          </div>
          <div class="inbox-scroll-list">
            ${conversationsHTML}
          </div>
        </div>

        <!-- Right Chat Window Pane -->
        <div class="chat-thread-pane">
          ${chatPaneHTML}
        </div>
      </div>
    `;
  },

  // 8. Explore View (With dynamic category filtering & Pinterest-style Masonry layout)
  "#explore": async function(params) {
    const state = await window.DB.state();
    
    // Check dynamic route parameter category
    const activeCategory = params.category || "";
    
    // Filter posts depending on category parameter
    let filteredPosts = state.posts;
    if (activeCategory) {
      filteredPosts = state.posts.filter(p => p.category === activeCategory.toLowerCase());
    }

    // explore grid compiling
    let exploreGridHTML = "";
    if (filteredPosts.length === 0) {
      exploreGridHTML = `
        <div class="empty-search-state card-blur">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <p class="font-semibold">No results found in "${activeCategory}"</p>
          <span class="text-secondary">Try browsing other category sections.</span>
        </div>
      `;
    } else {
      exploreGridHTML = `
        <div class="explore-masonry-grid">
          ${filteredPosts.map((p, idx) => {
            // Masonry layout sizes: span columns and rows
            let spanClass = "";
            if (idx % 6 === 0) {
              spanClass = "grid-span-tall"; // double row span
            } else if (idx % 7 === 2) {
              spanClass = "grid-span-wide"; // double column span
            }

            let mediaHTML = "";
            if (p.image.startsWith("canvas://")) {
              const cType = p.image.replace("canvas://", "");
              mediaHTML = `<canvas class="post-canvas-renderer explore-grid-canvas" data-type="${cType}"></canvas>`;
            } else {
              mediaHTML = `<img src="${p.image}" alt="Explore Grid Item" loading="lazy">`;
            }

            return `
              <a href="#post/${p.id}" class="explore-grid-card ${spanClass}">
                <div class="grid-media-wrapper">
                  ${mediaHTML}
                </div>
                <div class="grid-overlay">
                  <div class="grid-metric-item">
                    ${Icons.notificationsActive}
                    <span>${p.likes}</span>
                  </div>
                  <div class="grid-metric-item">
                    ${Icons.comment}
                    <span>${p.comments.length}</span>
                  </div>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      `;
    }

    // Categories array
    const categories = ["Nature", "Travel", "Food", "Technology", "Fashion", "Animals"];
    const tagsHTML = categories.map(cat => {
      const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
      const activeClass = isActive ? 'active' : '';
      const href = isActive ? '#explore' : `#explore/${cat.toLowerCase()}`;
      return `
        <a href="${href}" class="tag-chip font-semibold ${activeClass}">
          ${cat}
        </a>
      `;
    }).join('');

    return `
      <div class="explore-container">
        <!-- Search Row -->
        <header class="explore-header-row card-blur">
          <div class="explore-search-bar">
            <span class="search-icon-inside">${Icons.search}</span>
            <input type="text" id="explore-global-search" placeholder="Search creators, hashtags, captions...">
          </div>
        </header>

        <!-- Dynamic Category Chips -->
        <div class="explore-tags-carousel">
          <a href="#explore" class="tag-chip font-semibold ${!activeCategory ? 'active' : ''}">All</a>
          ${tagsHTML}
        </div>

        <!-- Masonry Grid Content -->
        <div class="explore-content-area">
          ${exploreGridHTML}
        </div>
      </div>
    `;
  },

  // 9. Settings View (With language selector dropdown and switches)
  "#settings": async function() {
    const user = await window.DB.getCurrentUser();
    const isDark = document.body.classList.contains("light-theme") ? false : true;

    return `
      <div class="settings-container card-blur">
        <h2 class="section-title font-semibold">Settings</h2>
        <p class="section-subtitle text-secondary">Manage your account preferences and display styling</p>
        
        <div class="settings-box-panel">
          
          <!-- Appearance Toggler -->
          <div class="settings-row-item">
            <div class="settings-col-text">
              <span class="settings-label font-semibold">Dark Mode Appearance</span>
              <p class="settings-desc">Switch between lights out dark mode and clear high-contrast light theme.</p>
            </div>
            <label class="toggle-switch-container">
              <input type="checkbox" id="settings-theme-toggle" ${isDark ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>

          <!-- Privacy Switch -->
          <div class="settings-row-item">
            <div class="settings-col-text">
              <span class="settings-label font-semibold">Private Profile</span>
              <p class="settings-desc">When private, only users you approve can view your gallery posts and story circles.</p>
            </div>
            <label class="toggle-switch-container">
              <input type="checkbox" id="settings-privacy-toggle">
              <span class="toggle-slider"></span>
            </label>
          </div>

          <!-- Notification Toggles -->
          <div class="settings-row-item">
            <div class="settings-col-text">
              <span class="settings-label font-semibold">Push Notifications</span>
              <p class="settings-desc">Receive real-time banners for likes, comment activity, and follows.</p>
            </div>
            <label class="toggle-switch-container">
              <input type="checkbox" id="settings-push-toggle" checked>
              <span class="toggle-slider"></span>
            </label>
          </div>

          <!-- Language Selector Select Dropdown -->
          <div class="settings-row-item">
            <div class="settings-col-text">
              <span class="settings-label font-semibold">Language / Select</span>
              <p class="settings-desc">Choose your default user interface rendering language locale.</p>
            </div>
            <div class="settings-select-wrapper">
              <select class="settings-select-dropdown" id="settings-language-select">
                <option value="en" selected>English</option>
                <option value="es">Español (Spanish)</option>
                <option value="fr">Français (French)</option>
                <option value="de">Deutsch (German)</option>
                <option value="ja">日本語 (Japanese)</option>
              </select>
            </div>
          </div>

          <!-- Specifications Info Box -->
          <div class="settings-info-box">
            <span class="info-label font-semibold">Frontend Platform Specifications</span>
            <div class="specs-grid">
              <div class="spec-row"><span class="spec-name">Framework:</span><span class="spec-val">Vanilla JS ES6 SPA</span></div>
              <div class="spec-row"><span class="spec-name">Design Language:</span><span class="spec-val">Instagram + Threads Hybrid</span></div>
              <div class="spec-row"><span class="spec-name">Styles:</span><span class="spec-val">Pure Vanilla CSS3 (Custom Variables)</span></div>
              <div class="spec-row"><span class="spec-name">State storage:</span><span class="spec-val">In-Memory Session Database</span></div>
            </div>
          </div>

          <!-- Logout Button -->
          <div class="settings-footer-actions">
            <button class="btn-danger font-semibold" id="btn-logout-trigger">Log Out Account</button>
          </div>

        </div>
      </div>
    `;
  },

  // 10. 404 View
  "#404": async function() {
    return `
      <div class="notfound-container card-blur">
        <div class="notfound-icon">
          <svg viewBox="0 0 24 24" width="72" height="72" fill="none" stroke="currentColor" stroke-width="1"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <h1 class="notfound-title font-bold">404</h1>
        <h2 class="notfound-subtitle font-semibold">Lost in the Grid</h2>
        <p class="notfound-desc text-secondary">The route you are trying to resolve does not exist or has been garbage collected.</p>
        <a href="#home" class="btn-primary">Return to Feed</a>
      </div>
    `;
  }
};

// Canvas drawing functions for generative placeholders
function drawCanvasPlaceholder(canvasElement, type) {
  const ctx = canvasElement.getContext('2d');
  
  // Set dimensions dynamically based on client bounding rect
  const w = canvasElement.getBoundingClientRect().width || 500;
  const h = canvasElement.getBoundingClientRect().height || 500;
  canvasElement.width = w;
  canvasElement.height = h;

  if (type === 'gradient-mesh' || type === 'profile-cover') {
    // 1. Mesh Gradient (Purple-Magenta-Orange)
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#9900FF');
    g.addColorStop(0.5, '#FF00CC');
    g.addColorStop(1, '#FF8A00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Glowing organic overlays
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    
    // Draw 3 fuzzy organic blobs
    const positions = [
      { x: w * 0.25, y: h * 0.3, r: Math.min(w, h) * 0.4 },
      { x: w * 0.75, y: h * 0.7, r: Math.min(w, h) * 0.5 },
      { x: w * 0.5, y: h * 0.5, r: Math.min(w, h) * 0.3 }
    ];
    
    positions.forEach(pos => {
      const radG = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, pos.r);
      radG.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
      radG.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = radG;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.r, 0, Math.PI * 2);
      ctx.fill();
    });
    
    ctx.restore();

    // Subtle technological grid pattern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const gridStep = 30;
    for (let x = 0; x < w; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } 
  else if (type === 'particles-flow') {
    // 2. Cosmic neon particles
    ctx.fillStyle = '#08090C';
    ctx.fillRect(0, 0, w, h);

    // Radial gradient glow
    const radial = ctx.createRadialGradient(w/2, h/2, 20, w/2, h/2, Math.max(w, h)/2);
    radial.addColorStop(0, 'rgba(0, 242, 254, 0.15)');
    radial.addColorStop(1, 'rgba(112, 0, 255, 0)');
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(w/2, h/2, Math.max(w, h)/2, 0, Math.PI * 2);
    ctx.fill();

    // Star particles
    ctx.fillStyle = '#FFF';
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 0.5 + Math.random() * 1.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Neon vector wires
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(w/2, h/2, Math.min(w, h) * 0.25, 0, Math.PI * 1.6);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 46, 147, 0.25)';
    ctx.beginPath();
    ctx.arc(w/2, h/2, Math.min(w, h) * 0.38, Math.PI * 0.4, Math.PI * 1.8);
    ctx.stroke();
  } 
  else if (type === 'sunset-wave') {
    // 3. Generative mountain sunset
    const bgG = ctx.createLinearGradient(0, 0, 0, h);
    bgG.addColorStop(0, '#090A0F');
    bgG.addColorStop(0.5, '#191B2D');
    bgG.addColorStop(1, '#2E193C');
    ctx.fillStyle = bgG;
    ctx.fillRect(0, 0, w, h);

    // Glowing sun
    const sunG = ctx.createRadialGradient(w/2, h * 0.45, 0, w/2, h * 0.45, Math.min(w, h) * 0.22);
    sunG.addColorStop(0, '#FFAA00');
    sunG.addColorStop(0.5, '#FF0055');
    sunG.addColorStop(1, 'rgba(255, 0, 85, 0)');
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(w/2, h * 0.45, Math.min(w, h) * 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Geometric mountain ranges
    for (let r = 0; r < 3; r++) {
      ctx.fillStyle = `rgba(18, 14, 36, ${0.4 + r * 0.25})`;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.6 + r * 30);
      
      const peakX = w * (0.3 + r * 0.2);
      const peakY = h * 0.45 + r * 40;
      ctx.lineTo(peakX, peakY);
      
      ctx.lineTo(w, h * 0.62 + r * 20);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
  }
  else if (type === 'food-sushi') {
    // 4. Food Category: Minimalist Sushi Plate
    ctx.fillStyle = '#FFEBE0'; // Soft salmon-tinted warm background
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    // Ceramic plate circle
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.06)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(w, h) * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    // Plate inner rim
    ctx.strokeStyle = '#F0D4C5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(w, h) * 0.31, 0, Math.PI * 2);
    ctx.stroke();

    // Draw three minimalist sushi rolls
    const positions = [
      { x: cx - 40, y: cy - 20, r: 24 },
      { x: cx + 20, y: cy - 40, r: 24 },
      { x: cx + 0, y: cy + 30, r: 24 }
    ];

    positions.forEach(pos => {
      // Outer seaweed black circle
      ctx.fillStyle = '#1D1E22';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.r, 0, Math.PI * 2);
      ctx.fill();

      // Inner white rice circle
      ctx.fillStyle = '#F5F5FA';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.r * 0.75, 0, Math.PI * 2);
      ctx.fill();

      // Orange center salmon fill
      ctx.fillStyle = '#FF5E36';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.r * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Wasabi green garnish blob beside plate
      ctx.fillStyle = '#B1E052';
      ctx.beginPath();
      ctx.arc(cx - 90, cy + 60, 10, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  else if (type === 'food-dessert') {
    // 5. Food Category: Matcha cake / lava dessert
    ctx.fillStyle = '#F0EAF8'; // soft violet backdrop
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    // Cake base block
    ctx.fillStyle = '#6E473B'; // chocolate brown base
    ctx.beginPath();
    ctx.ellipse(cx, cy + 40, 70, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillRect(cx - 70, cy - 10, 140, 50);

    ctx.beginPath();
    ctx.ellipse(cx, cy - 10, 70, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dripping green matcha cream glaze
    ctx.fillStyle = '#8CBF3F'; // matcha green
    ctx.beginPath();
    ctx.ellipse(cx, cy - 12, 72, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // drip paths
    ctx.beginPath();
    ctx.moveTo(cx - 50, cy - 10);
    ctx.quadraticCurveTo(cx - 40, cy + 20, cx - 35, cy + 25);
    ctx.quadraticCurveTo(cx - 30, cy + 20, cx - 20, cy - 10);
    ctx.lineTo(cx + 20, cy - 10);
    ctx.quadraticCurveTo(cx + 35, cy + 30, cx + 42, cy + 35);
    ctx.quadraticCurveTo(cx + 50, cy + 20, cx + 60, cy - 10);
    ctx.closePath();
    ctx.fill();

    // Cherry on top
    ctx.fillStyle = '#E53935'; // cherry red
    ctx.beginPath();
    ctx.arc(cx, cy - 35, 14, 0, Math.PI * 2);
    ctx.fill();

    // stem
    ctx.strokeStyle = '#4E342E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 47);
    ctx.quadraticCurveTo(cx + 15, cy - 70, cx + 25, cy - 65);
    ctx.stroke();
  }
  else if (type === 'fashion-sketch') {
    // 6. Fashion Category: Minimalist geometric sketch layout
    ctx.fillStyle = '#F5EFEB'; // Warm ivory tint
    ctx.fillRect(0, 0, w, h);

    // Decorative grid blocks
    ctx.fillStyle = 'rgba(230, 210, 200, 0.5)';
    ctx.fillRect(w * 0.1, h * 0.1, w * 0.5, h * 0.5);

    ctx.fillStyle = 'rgba(210, 220, 210, 0.4)';
    ctx.fillRect(w * 0.4, h * 0.35, w * 0.5, h * 0.55);

    // Fine lines representing mannequin sketch
    ctx.strokeStyle = '#4A3E3D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    // Abstract dress outline curve
    ctx.moveTo(w * 0.5, h * 0.15);
    ctx.lineTo(w * 0.4, h * 0.3);
    ctx.quadraticCurveTo(w * 0.3, h * 0.55, w * 0.35, h * 0.85);
    ctx.lineTo(w * 0.65, h * 0.85);
    ctx.quadraticCurveTo(w * 0.7, h * 0.55, w * 0.6, h * 0.3);
    ctx.closePath();
    ctx.stroke();

    // Sash line
    ctx.fillStyle = '#CC5A37'; // Terracotta sash
    ctx.beginPath();
    ctx.moveTo(w * 0.42, h * 0.45);
    ctx.lineTo(w * 0.58, h * 0.45);
    ctx.lineTo(w * 0.61, h * 0.5);
    ctx.lineTo(w * 0.39, h * 0.5);
    ctx.closePath();
    ctx.fill();
  }
  else if (type === 'animal-cat') {
    // 7. Animals Category: Stylized geometric cat face
    ctx.fillStyle = '#E8F5E9'; // Soft mint background
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    // Cat ears
    ctx.fillStyle = '#2E4A62'; // dark grey face triangles
    ctx.beginPath();
    ctx.moveTo(cx - 80, cy - 10);
    ctx.lineTo(cx - 90, cy - 110);
    ctx.lineTo(cx - 20, cy - 40);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 80, cy - 10);
    ctx.lineTo(cx + 90, cy - 110);
    ctx.lineTo(cx + 20, cy - 40);
    ctx.closePath();
    ctx.fill();

    // Ear inner pink
    ctx.fillStyle = '#FF8A80';
    ctx.beginPath();
    ctx.moveTo(cx - 74, cy - 20);
    ctx.lineTo(cx - 82, cy - 90);
    ctx.lineTo(cx - 30, cy - 40);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 74, cy - 20);
    ctx.lineTo(cx + 82, cy - 90);
    ctx.lineTo(cx + 30, cy - 40);
    ctx.closePath();
    ctx.fill();

    // Face main polygon
    ctx.fillStyle = '#37474F';
    ctx.beginPath();
    ctx.moveTo(cx - 100, cy - 10);
    ctx.lineTo(cx - 80, cy + 60);
    ctx.lineTo(cx, cy + 90);
    ctx.lineTo(cx + 80, cy + 60);
    ctx.lineTo(cx + 100, cy - 10);
    ctx.lineTo(cx, cy - 40);
    ctx.closePath();
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#C6FF00'; // neon yellow cat eyes
    ctx.beginPath();
    ctx.ellipse(cx - 40, cy + 15, 18, 10, Math.PI*0.1, 0, Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + 40, cy + 15, 18, 10, -Math.PI*0.1, 0, Math.PI*2);
    ctx.fill();

    // Pupil slits
    ctx.fillStyle = '#111';
    ctx.fillRect(cx - 42, cy + 8, 4, 14);
    ctx.fillRect(cx + 38, cy + 8, 4, 14);

    // Nose
    ctx.fillStyle = '#FF8A80'; // pink nose
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 40);
    ctx.lineTo(cx + 8, cy + 40);
    ctx.lineTo(cx, cy + 48);
    ctx.closePath();
    ctx.fill();
  }
  else if (type === 'animal-fox') {
    // 8. Animals Category: Stylized geometric fox
    ctx.fillStyle = '#E3F2FD'; // Soft sky blue background
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    // Fox head polygon cheeks
    ctx.fillStyle = '#E64A19'; // Bright orange
    ctx.beginPath();
    ctx.moveTo(cx, cy - 80);
    ctx.lineTo(cx - 110, cy + 10);
    ctx.lineTo(cx - 80, cy + 60);
    ctx.lineTo(cx, cy + 20);
    ctx.lineTo(cx + 80, cy + 60);
    ctx.lineTo(cx + 110, cy + 10);
    ctx.closePath();
    ctx.fill();

    // Ears
    ctx.fillStyle = '#BF360C';
    ctx.beginPath();
    ctx.moveTo(cx - 90, cy - 10);
    ctx.lineTo(cx - 95, cy - 100);
    ctx.lineTo(cx - 20, cy - 40);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 90, cy - 10);
    ctx.lineTo(cx + 95, cy - 100);
    ctx.lineTo(cx + 20, cy - 40);
    ctx.closePath();
    ctx.fill();

    // White fur patches on cheeks
    ctx.fillStyle = '#F5F5FA';
    ctx.beginPath();
    ctx.moveTo(cx, cy + 20);
    ctx.lineTo(cx - 80, cy + 60);
    ctx.lineTo(cx - 50, cy + 80);
    ctx.lineTo(cx, cy + 45);
    ctx.lineTo(cx + 50, cy + 80);
    ctx.lineTo(cx + 80, cy + 60);
    ctx.closePath();
    ctx.fill();

    // Nose tip
    ctx.fillStyle = '#212121';
    ctx.beginPath();
    ctx.arc(cx, cy + 46, 10, 0, Math.PI * 2);
    ctx.fill();

    // Black eyes
    ctx.fillStyle = '#212121';
    ctx.beginPath();
    ctx.arc(cx - 45, cy + 5, 8, 0, Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + 45, cy + 5, 8, 0, Math.PI*2);
    ctx.fill();
  }
  else if (type === 'travel-adventure') {
    // 9. Travel Category: Minimalist sunset landscape
    const skyG = ctx.createLinearGradient(0, 0, 0, h);
    skyG.addColorStop(0, '#FD746C');
    skyG.addColorStop(1, '#FF9068');
    ctx.fillStyle = skyG;
    ctx.fillRect(0, 0, w, h);

    // Glowing sun disk
    ctx.fillStyle = '#FFFDE4';
    ctx.beginPath();
    ctx.arc(w * 0.7, h * 0.45, Math.min(w, h) * 0.16, 0, Math.PI * 2);
    ctx.fill();

    // Mountain silhouettes
    ctx.fillStyle = '#373B44';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.7);
    ctx.lineTo(w * 0.4, h * 0.55);
    ctx.lineTo(w * 0.75, h * 0.75);
    ctx.lineTo(w, h * 0.6);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Front mountain ridges
    ctx.fillStyle = '#2A2C34';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.85);
    ctx.lineTo(w * 0.35, h * 0.72);
    ctx.lineTo(w * 0.65, h * 0.88);
    ctx.lineTo(w, h * 0.75);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Flying birds SVGs vectors
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.15, h * 0.3);
    ctx.quadraticCurveTo(w * 0.18, h * 0.26, w * 0.21, h * 0.3);
    ctx.quadraticCurveTo(w * 0.24, h * 0.26, w * 0.27, h * 0.3);
    ctx.stroke();
  }
  else if (type === 'travel-plane') {
    // 10. Travel Category: Flying plane outline
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#00C6FF');
    sky.addColorStop(1, '#0072FF');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // fluffy clouds
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.beginPath();
    ctx.arc(w*0.2, h*0.8, 80, 0, Math.PI*2);
    ctx.arc(w*0.35, h*0.85, 100, 0, Math.PI*2);
    ctx.arc(w*0.8, h*0.75, 70, 0, Math.PI*2);
    ctx.fill();

    // White airplane vector
    ctx.save();
    ctx.translate(w/2, h/2 - 20);
    ctx.rotate(-Math.PI / 6); // angled upwards
    
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1;

    // main fuselage
    ctx.beginPath();
    ctx.ellipse(0, 0, 90, 14, 0, 0, Math.PI*2);
    ctx.fill();

    // wings
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.lineTo(-40, -75);
    ctx.lineTo(-15, -75);
    ctx.lineTo(25, -8);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.lineTo(-40, 75);
    ctx.lineTo(-15, 75);
    ctx.lineTo(25, 8);
    ctx.closePath();
    ctx.fill();

    // tail fin
    ctx.beginPath();
    ctx.moveTo(-70, 0);
    ctx.lineTo(-90, -32);
    ctx.lineTo(-78, -32);
    ctx.lineTo(-55, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}

// Global drawing compiler
function compileAllCanvases() {
  const canvasList = document.querySelectorAll(".post-canvas-renderer");
  canvasList.forEach(canvas => {
    const type = canvas.getAttribute("data-type") || "gradient-mesh";
    drawCanvasPlaceholder(canvas, type);
  });
}

// Export modules to window
window.Views = Views;
window.compileAllCanvases = compileAllCanvases;
window.Icons = Icons;
window.makePostElementHTML = makePostElementHTML;
