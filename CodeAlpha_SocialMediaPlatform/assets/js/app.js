/**
 * CodeAlpha Social Media Platform - Main App Controller
 * Orchestrates event listeners, dynamic UI micro-interactions, canvas drawing compile, and theme controllers.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Initialization
  initTheme();

  // 2. Inject Static SVG Icons into Shell Elements
  injectShellIcons();

  // 3. Initialize Router Mapping
  Router.init({
    "#home": () => Views["#home"](),
    "#explore": (params) => Views["#explore"](params),
    "#explore/:category": (params) => Views["#explore"](params),
    "#messages": (params) => Views["#messages"](params),
    "#messages/:userId": (params) => Views["#messages/:userId"](params),
    "#profile": (params) => Views["#profile"](params),
    "#profile/:username": (params) => Views["#profile/:username"](params),
    "#post/:id": (params) => Views["#post/:id"](params),
    "#login": () => Views["#login"](),
    "#register": () => Views["#register"](),
    "#settings": () => Views["#settings"](),
    "#edit-profile": () => Views["#edit-profile"](),
    "#404": () => Views["#404"]()
  });

  // 4. Register Event Listeners
  registerDelegatedEventListeners();
  registerPageSpecificInitListeners();
  initCreatePostModalHandlers();
});

/* ==========================================================================
   THEME MANAGER
   ========================================================================== */
function initTheme() {
  const currentUser = window.DB.getCurrentUser();
  const theme = currentUser.theme || "dark";
  
  if (theme === "light") {
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
  }
  
  updateThemeIcon();
}

function toggleThemeGlobally() {
  const isLight = document.body.classList.toggle("light-theme");
  const theme = isLight ? "light" : "dark";
  
  // Persist in mock db state
  const user = window.DB.getCurrentUser();
  user.theme = theme;
  await window.DB.updateProfile(user.name, user.bio, user.website);
  
  // Update toggle controls if active in current view
  const inlineToggle = document.getElementById("settings-theme-toggle");
  if (inlineToggle) inlineToggle.checked = !isLight;
  
  updateThemeIcon();
  showToast(isLight ? "Light Mode activated ☀️" : "Dark Mode activated 🌙");
}

function updateThemeIcon() {
  const isLight = document.body.classList.contains("light-theme");
  const toggleBtn = document.getElementById("mobile-theme-toggle");
  if (toggleBtn) {
    toggleBtn.innerHTML = isLight ? window.Icons.moon : window.Icons.sun;
  }
}

/* ==========================================================================
   SVG ICON SHELL INJECTOR
   ========================================================================== */
function injectShellIcons() {
  // Desktop
  document.getElementById("nav-home").insertAdjacentHTML("afterbegin", window.Icons.home);
  document.getElementById("nav-explore").insertAdjacentHTML("afterbegin", window.Icons.explore);
  document.getElementById("nav-messages").insertAdjacentHTML("afterbegin", window.Icons.messages);
  document.getElementById("nav-profile").insertAdjacentHTML("afterbegin", window.Icons.profile);
  document.getElementById("nav-settings").insertAdjacentHTML("afterbegin", window.Icons.settings);
  document.getElementById("nav-create-post").insertAdjacentHTML("afterbegin", window.Icons.create);

  // Mobile Bottom Bar
  document.getElementById("m-nav-home").innerHTML = window.Icons.home;
  document.getElementById("m-nav-explore").innerHTML = window.Icons.explore;
  document.getElementById("m-nav-create").innerHTML = window.Icons.create;
  document.getElementById("m-nav-messages").innerHTML = window.Icons.messages;
  document.getElementById("m-nav-profile").innerHTML = window.Icons.profile;
}

/* ==========================================================================
   DELEGATED DOM EVENT LISTENERS
   ========================================================================== */
function registerDelegatedEventListeners() {
  
  // Theme Toggle Button Header
  document.getElementById("mobile-theme-toggle").addEventListener("click", () => {
    toggleThemeGlobally();
  });

  // Global Click Interactions (Delegated on document body)
  document.body.addEventListener("click", (e) => {
    
    // 1. Likes action
    const likeBtn = e.target.closest(".btn-like");
    if (likeBtn) {
      e.preventDefault();
      const card = likeBtn.closest("[data-post-id]");
      const postId = card.getAttribute("data-post-id");
      const post = await window.DB.toggleLike(postId);
      
      if (post) {
        likeBtn.classList.toggle("liked", post.liked);
        likeBtn.innerHTML = post.liked ? window.Icons.notificationsActive : window.Icons.notifications;
        
        // Update metric counts
        const likesSpan = card.querySelector(".likes-count");
        if (likesSpan) likesSpan.innerText = `${post.likes.toLocaleString()} likes`;
        
        // Visual heart animation
        if (post.liked) {
          likeBtn.style.transform = "scale(1.3)";
          setTimeout(() => likeBtn.style.transform = "", 200);
        }
      }
      return;
    }

    // 2. Bookmark Action
    const bookmarkBtn = e.target.closest(".btn-bookmark");
    if (bookmarkBtn) {
      e.preventDefault();
      const card = bookmarkBtn.closest("[data-post-id]");
      const postId = card.getAttribute("data-post-id");
      const post = window.DB.toggleBookmark(postId);
      
      if (post) {
        bookmarkBtn.classList.toggle("bookmarked", post.bookmarked);
        bookmarkBtn.innerHTML = post.bookmarked ? window.Icons.bookmarkActive : window.Icons.bookmark;
        showToast(post.bookmarked ? "Saved to Bookmarks" : "Removed from Bookmarks");
      }
      return;
    }

    // 3. Share Action
    const shareBtn = e.target.closest(".btn-share");
    if (shareBtn) {
      e.preventDefault();
      const postId = shareBtn.getAttribute("data-post-id");
      const shareUrl = `${window.location.origin}${window.location.pathname}#post/${postId}`;
      
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast("Link copied to clipboard! 🔗");
      }).catch(() => {
        // Fallback for non-secure contexts
        const textarea = document.createElement("textarea");
        textarea.value = shareUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast("Link copied to clipboard! 🔗");
      });
      return;
    }

    // 4. Quick Comments Submit (Feed View)
    const quickCommentBtn = e.target.closest(".quick-comment-submit");
    if (quickCommentBtn) {
      const card = quickCommentBtn.closest("[data-post-id]");
      const postId = card.getAttribute("data-post-id");
      const input = card.querySelector(".quick-comment-input");
      const commentText = input.value;
      
      const newComment = await window.DB.addComment(postId, commentText);
      if (newComment) {
        input.value = "";
        quickCommentBtn.classList.add("disabled");
        
        // Append comment row instantly to mini comments list
        const tinyList = card.querySelector(".comments-list-tiny");
        if (tinyList) {
          tinyList.insertAdjacentHTML("beforeend", `
            <div class="feed-comment-item">
              <span class="comment-author">${newComment.username}</span>
              <span class="comment-text">${newComment.text}</span>
            </div>
          `);
        }
        showToast("Comment published!");
      }
      return;
    }

    // 5. Dynamic Follow Toggle suggested creators
    const followToggle = e.target.closest(".btn-follow-toggle, .btn-profile-follow");
    if (followToggle) {
      e.preventDefault();
      const username = followToggle.getAttribute("data-user");
      const updatedUser = await window.DB.toggleFollow(username);
      
      if (updatedUser) {
        const text = updatedUser.following ? "Following" : "Follow";
        followToggle.innerText = text;
        
        if (updatedUser.following) {
          followToggle.classList.remove("btn-primary");
          followToggle.classList.add("btn-secondary");
          showToast(`Following @${username}`);
        } else {
          followToggle.classList.remove("btn-secondary");
          followToggle.classList.add("btn-primary");
          showToast(`Unfollowed @${username}`);
        }
        
        // Re-sync user badge counters if on own profile page
        if (window.location.hash === "#profile") {
          window.location.reload();
        }
      }
      return;
    }

    // 6. Notifications drop trigger toggler
    const notifTrigger = e.target.closest("#nav-notifications-trigger, #mobile-notification-btn");
    if (notifTrigger) {
      e.preventDefault();
      toggleNotificationsPanel();
      return;
    }

    // 7. Mark notifications all read
    const markReadBtn = e.target.closest("#notifications-mark-read-btn");
    if (markReadBtn) {
      window.DB.markAllNotificationsRead();
      loadNotificationsListHTML();
      updateNotificationsBadge();
      showToast("All notifications marked as read");
      return;
    }

    // 8. Messages Send Trigger Click
    const sendMsgBtn = e.target.closest(".btn-send-message");
    if (sendMsgBtn) {
      const chatId = sendMsgBtn.getAttribute("data-chat-id");
      const input = document.querySelector(".chat-message-input-text");
      sendMessageFlow(chatId, input);
      return;
    }

    // 9. Profile tabs switcher (Posts vs Saved)
    const tabBtn = e.target.closest(".profile-tabs-nav .tab-btn");
    if (tabBtn) {
      const targetTab = tabBtn.getAttribute("data-tab");
      
      // Toggle nav
      document.querySelectorAll(".profile-tabs-nav .tab-btn").forEach(btn => btn.classList.remove("active"));
      tabBtn.classList.add("active");
      
      // Toggle blocks
      document.querySelectorAll(".profile-container .tab-content").forEach(el => el.classList.remove("active"));
      document.getElementById(`profile-tab-content-${targetTab}`).classList.add("active");
      
      // Trigger canvas render if saved tab compiles dynamic images
      window.compileAllCanvases();
      return;
    }

    // 10. Single post detail comment submit
    const postDetailCommentBtn = e.target.closest(".btn-comment-post");
    if (postDetailCommentBtn) {
      const postId = postDetailCommentBtn.getAttribute("data-post-id");
      const input = document.querySelector(".detail-comment-input");
      const text = input.value;
      
      const newComment = await window.DB.addComment(postId, text);
      if (newComment) {
        input.value = "";
        postDetailCommentBtn.classList.add("disabled");
        
        // Append comments dynamically
        const container = document.querySelector(".comments-dynamic-list");
        if (container) {
          container.insertAdjacentHTML("beforeend", `
            <div class="detail-comment-item">
              <div class="avatar-container mini">
                <img src="${newComment.avatar || 'assets/images/avatar_alice.png'}" alt="${newComment.username}">
              </div>
              <div class="comment-bubble">
                <div class="comment-header-row">
                  <span class="comment-author font-semibold">${newComment.username}</span>
                  <span class="comment-time">Just now</span>
                </div>
                <p class="comment-text-content">${newComment.text}</p>
              </div>
            </div>
          `);
          
          // Scroll details container comments list down
          const scrollArea = document.querySelector(".comments-scroll-area");
          if (scrollArea) scrollArea.scrollTop = scrollArea.scrollHeight;
        }
        showToast("Comment posted!");
      }
      return;
    }

    // 11. Story Circle Click (launch Story Viewer)
    const storyCircle = e.target.closest(".story-circle");
    if (storyCircle) {
      const storyIndex = parseInt(storyCircle.getAttribute("data-story-index"));
      openStoryViewer(storyIndex);
      return;
    }

    // 12. Password reveal toggles
    const passReveal = e.target.closest(".btn-password-toggle");
    if (passReveal) {
      const input = passReveal.parentElement.querySelector("input");
      if (input.type === "password") {
        input.type = "text";
        passReveal.innerText = "Hide";
      } else {
        input.type = "password";
        passReveal.innerText = "Show";
      }
      return;
    }

    // Close notifications panel clicking outside
    const panel = document.getElementById("notifications-dropdown");
    if (panel && !panel.classList.contains("hidden") && !e.target.closest("#notifications-dropdown") && !e.target.closest("#nav-notifications-trigger") && !e.target.closest("#mobile-notification-btn")) {
      panel.classList.add("hidden");
    }
  });

  // Enable/Disable Quick Comment Buttons depending on inputs
  document.body.addEventListener("input", (e) => {
    if (e.target.classList.contains("quick-comment-input")) {
      const card = e.target.closest("[data-post-id]");
      const submitBtn = card.querySelector(".quick-comment-submit");
      if (e.target.value.trim().length > 0) {
        submitBtn.classList.remove("disabled");
      } else {
        submitBtn.classList.add("disabled");
      }
    }

    if (e.target.classList.contains("detail-comment-input")) {
      const container = e.target.parentElement;
      const submitBtn = container.querySelector(".btn-comment-post");
      if (e.target.value.trim().length > 0) {
        submitBtn.classList.remove("disabled");
      } else {
        submitBtn.classList.add("disabled");
      }
    }

    if (e.target.classList.contains("chat-message-input-text")) {
      const container = e.target.parentElement;
      const submitBtn = container.querySelector(".btn-send-message");
      if (e.target.value.trim().length > 0) {
        submitBtn.classList.remove("disabled");
      } else {
        submitBtn.classList.add("disabled");
      }
    }

    // Explore Search bar event redirection
    if (e.target.id === "explore-global-search") {
      const q = e.target.value;
      clearTimeout(window.searchDebounceTimer);
      window.searchDebounceTimer = setTimeout(() => {
        if (q.trim()) {
          window.location.hash = `#explore?q=${encodeURIComponent(q.trim())}`;
        } else {
          window.location.hash = "#explore";
        }
      }, 500);
    }
  });

  // Handle Input keypress enter submit comment
  document.body.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (e.target.classList.contains("quick-comment-input")) {
        const card = e.target.closest("[data-post-id]");
        card.querySelector(".quick-comment-submit").click();
      }
      if (e.target.classList.contains("detail-comment-input")) {
        const pane = e.target.closest(".post-details-text-pane");
        pane.querySelector(".btn-comment-post").click();
      }
      if (e.target.classList.contains("chat-message-input-text")) {
        const panel = e.target.closest(".chat-input-composer-panel");
        panel.querySelector(".btn-send-message").click();
      }
    }
  });
}

/* ==========================================================================
   PAGE LIFECYCLE LISTENERS
   ========================================================================== */
function registerPageSpecificInitListeners() {
  
  // Trigger on ANY view render completion
  window.addEventListener("page:any:rendered", () => {
    // Compile Generative Canvas Posts
    window.compileAllCanvases();
    // Update shell states
    updateBadgeCountsOnLoad();
  });

  // Login page specific
  window.addEventListener("page:rendered:#login", () => {
    const form = document.getElementById("login-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("login-username").value;
      const p = document.getElementById("login-password").value;
      
      const success = await window.DB.login(u, p);
      if (success) {
        // Sync active user credentials
        updateSidebarUserBadge();
        window.location.hash = "#home";
        showToast("Welcome back!");
      } else {
        const errorMsg = document.getElementById("login-error-message");
        errorMsg.innerText = "Invalid credentials. Password must be 4+ characters.";
        errorMsg.classList.remove("hidden");
      }
    });
  });

  // Register page specific
  window.addEventListener("page:rendered:#register", () => {
    const form = document.getElementById("register-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = document.getElementById("reg-name").value;
      const email = document.getElementById("reg-email").value;
      const u = document.getElementById("reg-username").value;
      const p = document.getElementById("reg-password").value;
      
      // Update mock profile info
      await window.DB.updateProfile(n, `Frontend Designer & Explorer. Joined as @${u}! ✨`, `https://codealpha.dev/${u}`);
      
      const success = await window.DB.login(u, p);
      if (success) {
        updateSidebarUserBadge();
        window.location.hash = "#home";
        showToast("Account created successfully!");
      } else {
        const errorMsg = document.getElementById("register-error-message");
        errorMsg.innerText = "Registration error. Password must be 6+ characters.";
        errorMsg.classList.remove("hidden");
      }
    });
  });

  // Settings page specific
  window.addEventListener("page:rendered:#settings", () => {
    const themeToggle = document.getElementById("settings-theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("change", () => {
        toggleThemeGlobally();
      });
    }

    // Language dropdown selection listener
    const languageSelect = document.getElementById("settings-language-select");
    if (languageSelect) {
      languageSelect.addEventListener("change", () => {
        const text = languageSelect.options[languageSelect.selectedIndex].text;
        showToast(`Language changed to ${text}`);
      });
    }

    // Privacy and notification switch listeners
    const privacyToggle = document.getElementById("settings-privacy-toggle");
    if (privacyToggle) {
      privacyToggle.addEventListener("change", () => {
        showToast(privacyToggle.checked ? "Profile visibility set to Private" : "Profile visibility set to Public");
      });
    }

    const pushToggle = document.getElementById("settings-push-toggle");
    if (pushToggle) {
      pushToggle.addEventListener("change", () => {
        showToast(pushToggle.checked ? "Push notifications enabled" : "Push notifications muted");
      });
    }

    const logoutBtn = document.getElementById("btn-logout-trigger");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        await window.DB.logout();
        window.location.hash = "#login";
        showToast("Logged out successfully");
      });
    }
  });

  // Edit profile page specific
  window.addEventListener("page:rendered:#edit-profile", () => {
    const form = document.getElementById("edit-profile-form");
    const avatarInput = document.getElementById("edit-avatar-input");
    const avatarPreview = document.getElementById("edit-avatar-preview");
    const avatarRemove = document.getElementById("edit-avatar-remove");
    const bioTextarea = document.getElementById("edit-bio");
    const bioCharCounter = document.getElementById("bio-char-count");
    
    let uploadedAvatarBase64 = null;

    // Character countdown
    bioTextarea.addEventListener("input", () => {
      bioCharCounter.innerText = bioTextarea.value.length;
    });

    // File preview
    avatarInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          uploadedAvatarBase64 = event.target.result;
          avatarPreview.src = uploadedAvatarBase64;
        };
        reader.readAsDataURL(file);
      }
    });

    avatarRemove.addEventListener("click", () => {
      uploadedAvatarBase64 = "assets/images/avatar_current.png"; // Reset to default placeholder
      avatarPreview.src = uploadedAvatarBase64;
      showToast("Avatar image reset");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("edit-name").value;
      const bio = bioTextarea.value;
      const web = document.getElementById("edit-website").value;

      await window.DB.updateProfile(name, bio, web, uploadedAvatarBase64);
      updateSidebarUserBadge();
      window.location.hash = "#profile";
      showToast("Profile settings updated!");
    });
  });

  // Chat window page specific
  window.addEventListener("page:rendered:#messages/:userId", (e) => {
    scrollChatContainerToBottom();
  });
  window.addEventListener("page:rendered:#messages", (e) => {
    scrollChatContainerToBottom();
  });

  // Register dynamic hook when automated chatbot replies
  window.onNewMessageReceived = (userId, message) => {
    const chatContainer = document.getElementById("chat-messages-container");
    if (chatContainer && chatContainer.getAttribute("data-chat-id") === userId) {
      // Append incoming bubble
      chatContainer.insertAdjacentHTML("beforeend", `
        <div class="message-row row-incoming">
          <div class="avatar-container super-mini">
            <img src="${document.querySelector('.avatar-info-group img').src}" alt="contact">
          </div>
          <div class="message-bubble incoming">
            <p class="message-text-body">${message.text}</p>
            <span class="message-timestamp">${message.time}</span>
          </div>
        </div>
      `);
      scrollChatContainerToBottom();
      playIncomingMessageSoundEffect();
    } else {
      // Show toast if messages list is not open
      showToast(`New message from @${userId}: "${message.text}"`);
    }
  };
}

/* ==========================================================================
   MESSAGING FLOW
   ========================================================================== */
function sendMessageFlow(chatId, input) {
  const text = input.value;
  if (!text.trim()) return;

  const msg = window.DB.sendMessage(chatId, text);
  if (msg) {
    input.value = "";
    document.querySelector(".btn-send-message").classList.add("disabled");
    
    // Append outgoing bubble instantly
    const chatContainer = document.getElementById("chat-messages-container");
    if (chatContainer) {
      chatContainer.insertAdjacentHTML("beforeend", `
        <div class="message-row row-outgoing">
          <div class="message-bubble outgoing">
            <p class="message-text-body">${msg.text}</p>
            <span class="message-timestamp">${msg.time}</span>
          </div>
        </div>
      `);
      scrollChatContainerToBottom();
    }
  }
}

function scrollChatContainerToBottom() {
  const scrollPane = document.getElementById("chat-messages-container");
  if (scrollPane) {
    scrollPane.scrollTop = scrollPane.scrollHeight;
  }
}

function playIncomingMessageSoundEffect() {
  // Silent fallback: just show minor micro-animation flare on messaging badge link
  const link = document.querySelector("[data-route='#messages']");
  if (link) {
    link.style.transform = "scale(1.15)";
    setTimeout(() => link.style.transform = "", 150);
  }
}

/* ==========================================================================
   NOTIFICATIONS DRAWER CONTROL
   ========================================================================== */
function toggleNotificationsPanel() {
  const panel = document.getElementById("notifications-dropdown");
  const isHidden = panel.classList.toggle("hidden");
  
  if (!isHidden) {
    loadNotificationsListHTML();
    // Hide notifications indicator badge
    document.getElementById("notifications-badge").classList.add("hidden");
  }
}

function loadNotificationsListHTML() {
  const container = document.getElementById("notifications-list-container");
  const notifs = window.DB.getNotifications();
  
  if (notifs.length === 0) {
    container.innerHTML = `<div class="empty-profile-state" style="padding: 30px;"><p>No notifications yet</p></div>`;
    return;
  }

  container.innerHTML = notifs.map(n => {
    let msg = "";
    if (n.type === "like") msg = `liked your <a href="#post/${n.postId || 1}" class="notification-text-bold">post</a>`;
    else if (n.type === "comment") msg = `commented: "${n.text}"`;
    else if (n.type === "follow") msg = `started following you`;
    else if (n.type === "mention") msg = `mentioned you in a <a href="#post/${n.postId || 1}" class="notification-text-bold">comment</a>`;

    const unreadClass = n.read ? "" : "unread";

    return `
      <div class="notification-card-item ${unreadClass}">
        <div class="avatar-container mini">
          <img src="${n.user.avatar}" alt="${n.user.username}">
        </div>
        <div class="notification-meta-info" style="flex-grow: 1;">
          <p><span class="notification-text-bold">${n.user.username}</span> ${msg}</p>
          <span class="post-time">${n.time}</span>
        </div>
      </div>
    `;
  }).join('');
}

function updateNotificationsBadge() {
  const notifs = window.DB.getNotifications();
  const unreadCount = notifs.filter(n => !n.read).length;
  const badge = document.getElementById("notifications-badge");
  
  if (unreadCount > 0) {
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

/* ==========================================================================
   CREATE POST MODAL ENGINE
   ========================================================================== */
function initCreatePostModalHandlers() {
  const dragZone = document.getElementById("upload-drag-zone");
  const fileInput = document.getElementById("post-image-file-input");
  const previewContainer = document.getElementById("upload-preview-container");
  const previewImg = document.getElementById("upload-preview-img");
  const removePreviewBtn = document.getElementById("btn-remove-preview");
  const captionTextarea = document.getElementById("post-caption-textarea");
  const charCounter = document.getElementById("caption-char-counter");
  const submitBtn = document.getElementById("btn-submit-post");
  const form = document.getElementById("create-post-form");

  let localImageBase64 = null;

  // Toggle open
  window.openCreatePostModal = () => {
    document.getElementById("create-post-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Lock page scroll
  };

  window.closeCreatePostModal = () => {
    document.getElementById("create-post-modal").classList.add("hidden");
    document.body.style.overflow = "";
    resetCreateForm();
  };

  function resetCreateForm() {
    localImageBase64 = null;
    previewContainer.classList.add("hidden");
    dragZone.classList.remove("hidden");
    previewImg.src = "";
    captionTextarea.value = "";
    charCounter.innerText = "0";
    submitBtn.classList.add("disabled");
    submitBtn.setAttribute("disabled", "true");
  }

  // Browse triggers
  dragZone.addEventListener("click", () => fileInput.click());

  // Drag and drop event listeners
  ["dragenter", "dragover"].forEach(eventName => {
    dragZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dragZone.style.borderColor = "var(--accent-color)";
    }, false);
  });

  ["dragleave", "drop"].forEach(eventName => {
    dragZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dragZone.style.borderColor = "var(--border-color)";
    }, false);
  });

  dragZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer.files[0];
    handlePostFileSelected(file);
  });

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    handlePostFileSelected(file);
  });

  function handlePostFileSelected(file) {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        localImageBase64 = event.target.result;
        previewImg.src = localImageBase64;
        
        dragZone.classList.add("hidden");
        previewContainer.classList.remove("hidden");
        checkSubmitStatus();
      };
      reader.readAsDataURL(file);
    } else {
      showToast("Please choose an image file type only ⚠️");
    }
  }

  // Remove preview
  removePreviewBtn.addEventListener("click", () => {
    resetCreateForm();
  });

  // Characters watch
  captionTextarea.addEventListener("input", () => {
    charCounter.innerText = captionTextarea.value.length;
    checkSubmitStatus();
  });

  function checkSubmitStatus() {
    if (localImageBase64 && captionTextarea.value.trim().length > 0) {
      submitBtn.classList.remove("disabled");
      submitBtn.removeAttribute("disabled");
    } else {
      submitBtn.classList.add("disabled");
      submitBtn.setAttribute("disabled", "true");
    }
  }

  // Form Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!localImageBase64 || !captionTextarea.value.trim()) return;

    window.DB.addPost(localImageBase64, captionTextarea.value);
    
    // Close modal
    window.closeCreatePostModal();
    
    // Redirect to Home Feed view
    window.location.hash = "#home";
    showToast("Post shared successfully! ✨");
  });
}

/* ==========================================================================
   STORY VIEWER CAROUSEL COMPILER
   ========================================================================== */
let storyViewerTimer = null;
let currentStoryGroupIndex = 0;
let currentStoryProgressFill = 0;

const storiesData = [
  { username: "Alex Rivera", avatar: "assets/images/avatar_current.png", time: "Just now", image: "canvas://gradient-mesh" },
  { username: "alice_neon", avatar: "assets/images/avatar_alice.png", time: "3h ago", image: "assets/images/post_cyberpunk.png" },
  { username: "cyber_junkie", avatar: "assets/images/avatar_alice.png", time: "5h ago", image: "assets/images/post_cozy.png" },
  { username: "aurora_borealis", avatar: "assets/images/avatar_alice.png", time: "8h ago", image: "assets/images/post_aurora.png" },
  { username: "cozy_coder", avatar: "assets/images/avatar_current.png", time: "1d ago", image: "assets/images/post_cozy.png" },
  { username: "space_oddity", avatar: "assets/images/avatar_current.png", time: "2d ago", image: "assets/images/post_retro.png" },
  { username: "travel_bug", avatar: "assets/images/avatar_alice.png", time: "2h ago", image: "canvas://travel-adventure" },
  { username: "foodie_chef", avatar: "assets/images/avatar_alice.png", time: "4h ago", image: "canvas://food-sushi" },
  { username: "fashion_guru", avatar: "assets/images/avatar_alice.png", time: "6h ago", image: "canvas://fashion-sketch" },
  { username: "animal_lover", avatar: "assets/images/avatar_current.png", time: "8h ago", image: "canvas://animal-cat" }
];

function openStoryViewer(index) {
  currentStoryGroupIndex = index;
  document.getElementById("story-viewer-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  
  loadStoryIndexData(index);
}

function loadStoryIndexData(index) {
  const story = storiesData[index];
  if (!story) {
    window.closeStoryViewerModal();
    return;
  }

  // Populate info
  document.getElementById("story-viewer-avatar").src = story.avatar;
  document.getElementById("story-viewer-username").innerText = story.username;
  document.getElementById("story-viewer-time").innerText = story.time;
  
  // Media source logic
  const mediaImg = document.getElementById("story-viewer-media");
  if (story.image.startsWith("canvas://")) {
    // Generate beautiful abstract image representation on local canvas if special prefix
    mediaImg.src = "assets/images/post_cyberpunk.png";
  } else {
    mediaImg.src = story.image;
  }

  // Build progress indicator elements
  const progressBox = document.getElementById("story-progress-indicators");
  progressBox.innerHTML = storiesData.map((_, i) => `
    <div class="story-progress-bar-bg">
      <div class="story-progress-bar-fill" id="story-progress-fill-${i}"></div>
    </div>
  `).join('');

  // Auto fill previous completed stories
  for (let i = 0; i < index; i++) {
    const fill = document.getElementById(`story-progress-fill-${i}`);
    if (fill) fill.style.width = "100%";
  }

  // Animate timer progress (4s per story)
  clearInterval(storyViewerTimer);
  currentStoryProgressFill = 0;
  
  const currentFill = document.getElementById(`story-progress-fill-${index}`);
  
  storyViewerTimer = setInterval(() => {
    currentStoryProgressFill += 1.25; // updates every 50ms (total 4000ms = 4 seconds)
    if (currentFill) currentFill.style.width = `${currentStoryProgressFill}%`;
    
    if (currentStoryProgressFill >= 100) {
      clearInterval(storyViewerTimer);
      // Advance to next story
      if (currentStoryGroupIndex < storiesData.length - 1) {
        loadStoryIndexData(currentStoryGroupIndex + 1);
        currentStoryGroupIndex++;
      } else {
        window.closeStoryViewerModal();
      }
    }
  }, 50);
}

window.closeStoryViewerModal = () => {
  clearInterval(storyViewerTimer);
  document.getElementById("story-viewer-modal").classList.add("hidden");
  document.body.style.overflow = "";
};

// Next & Prev story buttons
document.getElementById("btn-story-prev").addEventListener("click", (e) => {
  e.stopPropagation();
  if (currentStoryGroupIndex > 0) {
    currentStoryGroupIndex--;
    loadStoryIndexData(currentStoryGroupIndex);
  }
});

document.getElementById("btn-story-next").addEventListener("click", (e) => {
  e.stopPropagation();
  if (currentStoryGroupIndex < storiesData.length - 1) {
    currentStoryGroupIndex++;
    loadStoryIndexData(currentStoryGroupIndex);
  } else {
    window.closeStoryViewerModal();
  }
});

/* ==========================================================================
   SHELL STATE RE-SYNCS ON RENDER
   ========================================================================== */
function updateBadgeCountsOnLoad() {
  updateNotificationsBadge();
}

function updateSidebarUserBadge() {
  const user = window.DB.getCurrentUser();
  const avatar = document.getElementById("sidebar-user-avatar");
  const username = document.getElementById("sidebar-username");
  const name = document.getElementById("sidebar-fullname");

  if (avatar) avatar.src = user.avatar;
  if (username) username.innerText = user.username;
  if (name) name.innerText = user.name;
}

function updateBadgeCountsOnLoad() {
  updateNotificationsBadge();
}

/* ==========================================================================
   TRANSIENT TOAST ALERT INJECTORS
   ========================================================================== */
function showToast(text, duration = 3000) {
  const container = document.getElementById("toast-holder");
  const toastId = `toast-${Date.now()}`;
  
  const html = `
    <div class="toast-item-banner" id="${toastId}">
      <span>${text}</span>
    </div>
  `;
  container.insertAdjacentHTML("beforeend", html);
  
  setTimeout(() => {
    const toast = document.getElementById(toastId);
    if (toast) {
      toast.style.animation = "fadeIn 0.2s reverse forwards";
      setTimeout(() => toast.remove(), 250);
    }
  }, duration);
}
