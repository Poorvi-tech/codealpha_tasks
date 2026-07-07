/**
 * CodeAlpha Social Media Platform - Data Store
 * Handles in-memory session state management with no LocalStorage caching.
 */

const DEFAULT_STATE = {
  currentUser: {
    username: "pixel_architect",
    name: "Alex Rivera",
    bio: "Digital artist & frontend explorer. Building clean interfaces and aesthetic layouts. 🚀✨",
    website: "https://codealpha.dev/alex",
    avatar: "assets/images/avatar_current.png",
    cover: "canvas://profile-cover",
    postsCount: 18,
    followersCount: 1420,
    followingCount: 482,
    theme: "dark"
  },
  suggestedUsers: [
    { username: "alice_neon", name: "Alice Vance", avatar: "assets/images/avatar_alice.png", verified: true, following: false },
    { username: "cyber_junkie", name: "Marcus Chen", avatar: "assets/images/avatar_alice.png", verified: false, following: false },
    { username: "aurora_borealis", name: "Sophia Hansen", avatar: "assets/images/avatar_alice.png", verified: true, following: false },
    { username: "cozy_coder", name: "Emily Watson", avatar: "assets/images/avatar_current.png", verified: false, following: false },
    { username: "space_oddity", name: "David Stark", avatar: "assets/images/avatar_current.png", verified: false, following: false },
    { username: "travel_bug", name: "Liam Carter", avatar: "assets/images/avatar_alice.png", verified: true, following: false },
    { username: "foodie_chef", name: "Chloe Dupont", avatar: "assets/images/avatar_alice.png", verified: true, following: false },
    { username: "fashion_guru", name: "Zoe Kravitz", avatar: "assets/images/avatar_alice.png", verified: true, following: false },
    { username: "animal_lover", name: "Noah Thorne", avatar: "assets/images/avatar_current.png", verified: false, following: false }
  ],
  hashtags: [
    { name: "#cyberpunk", postsCount: "128k" },
    { name: "#webdevelopment", postsCount: "84.2k" },
    { name: "#aesthetic", postsCount: "210k" },
    { name: "#nature", postsCount: "315k" },
    { name: "#foodart", postsCount: "94.6k" },
    { name: "#streetwear", postsCount: "152k" },
    { name: "#wildlife", postsCount: "73.1k" }
  ],
  notifications: [
    { id: 1, type: "like", user: { username: "alice_neon", avatar: "assets/images/avatar_alice.png" }, target: "post", time: "5m ago", read: false },
    { id: 2, type: "comment", user: { username: "cyber_junkie", avatar: "assets/images/avatar_alice.png" }, text: "This lighting is insane! 🔥", target: "post", time: "30m ago", read: false },
    { id: 3, type: "follow", user: { username: "aurora_borealis", avatar: "assets/images/avatar_alice.png" }, target: "profile", time: "2h ago", read: true },
    { id: 4, type: "like", user: { username: "cozy_coder", avatar: "assets/images/avatar_current.png" }, target: "post", time: "5h ago", read: true },
    { id: 5, type: "mention", user: { username: "space_oddity", avatar: "assets/images/avatar_current.png" }, text: "check this out @pixel_architect", target: "post", time: "1d ago", read: true },
    { id: 6, type: "comment", user: { username: "alice_neon", avatar: "assets/images/avatar_alice.png" }, text: "Beautiful composition!", target: "post", time: "2d ago", read: true },
    { id: 7, type: "follow", user: { username: "travel_bug", avatar: "assets/images/avatar_alice.png" }, target: "profile", time: "3d ago", read: true },
    { id: 8, type: "mention", user: { username: "fashion_guru", avatar: "assets/images/avatar_alice.png" }, text: "Amazing lines! @pixel_architect", target: "post", time: "4d ago", read: true }
  ],
  chats: [
    {
      id: "alice_neon",
      user: { username: "alice_neon", name: "Alice Vance", avatar: "assets/images/avatar_alice.png", status: "online" },
      messages: [
        { id: 1, sender: "alice_neon", text: "Hey Alex! Love your latest cyberpunk render.", time: "10:30 AM" },
        { id: 2, sender: "current", text: "Thanks Alice! Means a lot coming from you.", time: "10:32 AM" },
        { id: 3, sender: "alice_neon", text: "What tool did you use for the reflections?", time: "10:33 AM" },
        { id: 4, sender: "current", text: "Mainly HTML canvas with high-dynamic range filters and overlays. I can share the script later!", time: "10:35 AM" },
        { id: 5, sender: "alice_neon", text: "That would be awesome, please do!", time: "10:36 AM" }
      ]
    },
    {
      id: "cyber_junkie",
      user: { username: "cyber_junkie", name: "Marcus Chen", avatar: "assets/images/avatar_alice.png", status: "offline" },
      messages: [
        { id: 1, sender: "cyber_junkie", text: "Yo, are you joining the dev hackathon tomorrow?", time: "Yesterday" },
        { id: 2, sender: "current", text: "Yeah, definitely! Teamed up with Sophia.", time: "Yesterday" },
        { id: 3, sender: "cyber_junkie", text: "Nice, see you there man.", time: "Yesterday" }
      ]
    },
    {
      id: "aurora_borealis",
      user: { username: "aurora_borealis", name: "Sophia Hansen", avatar: "assets/images/avatar_alice.png", status: "online" },
      messages: [
        { id: 1, sender: "current", text: "Hey Sophia, did you finish the design variables?", time: "2 days ago" },
        { id: 2, sender: "aurora_borealis", text: "Yes! Uploaded them to the style.css. Take a look.", time: "2 days ago" }
      ]
    }
  ],
  posts: [
    {
      id: 1,
      username: "alice_neon",
      avatar: "assets/images/avatar_alice.png",
      time: "2 hours ago",
      image: "assets/images/post_cyberpunk.png",
      category: "technology",
      caption: "Lost in the neon rain. City streets feeling like a scene straight out of Blade Runner tonight. 🌧️⚡ #cyberpunk #neonvibes #streetphotography #retrofuture",
      likes: 1242,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "pixel_architect", text: "The reflections on the wet asphalt are absolutely stunning!", time: "1h ago" },
        { username: "cyber_junkie", text: "This lighting is insane! 🔥", time: "30m ago" },
        { username: "space_oddity", text: "Cyberpunk 2077 vibes for real.", time: "10m ago" }
      ]
    },
    {
      id: 2,
      username: "cozy_coder",
      avatar: "assets/images/avatar_current.png",
      time: "4 hours ago",
      image: "assets/images/post_cozy.png",
      category: "technology",
      caption: "Rainy days call for a cozy corner, a warm fireplace, and infinite lines of code. ☕💻 What's your ideal coding environment? #cozyvibes #interiordesign #developerlife #aesthetic",
      likes: 853,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "alice_neon", text: "Now this is the definition of comfy.", time: "3h ago" },
        { username: "pixel_architect", text: "Need that armchair in my office immediately.", time: "2h ago" }
      ]
    },
    {
      id: 3,
      username: "aurora_borealis",
      avatar: "assets/images/avatar_alice.png",
      time: "8 hours ago",
      image: "assets/images/post_aurora.png",
      category: "nature",
      caption: "Witnessed the dance of the lights over the silent lakes. Nature's lightshow never fails to amaze. 🌌🏔️ #aurora #naturelovers #northernlights #scenic #aesthetic",
      likes: 2198,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "space_oddity", text: "Unbelievable. Added to my travel bucket list.", time: "6h ago" },
        { username: "cozy_coder", text: "The colors are spectacular!", time: "5h ago" }
      ]
    },
    {
      id: 4,
      username: "space_oddity",
      avatar: "assets/images/avatar_current.png",
      time: "1 day ago",
      image: "assets/images/post_retro.png",
      category: "travel",
      caption: "Cruising into the sunset grid. Loving this new synthwave rendering. Palm trees, wireframes, and neon vibes. 🌴🌅 #synthwave #vaporwave #render #retrofuture #webdev",
      likes: 641,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "alice_neon", text: "Gives me 80s arcade vibes!", time: "20h ago" }
      ]
    },
    {
      id: 5,
      username: "pixel_architect",
      avatar: "assets/images/avatar_current.png",
      time: "1 day ago",
      image: "canvas://gradient-mesh",
      category: "technology",
      caption: "Experimenting with CSS glassmorphism overlay on a dynamic HTML5 canvas gradient mesh. Clean aesthetics matter. 💎🎨 #uidesign #webdevelopment #glassmorphism #canvas",
      likes: 954,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "alice_neon", text: "Wow, this UI looks so clean!", time: "18h ago" }
      ]
    },
    {
      id: 6,
      username: "cyber_junkie",
      avatar: "assets/images/avatar_alice.png",
      time: "2 days ago",
      image: "assets/images/post_cyberpunk.png",
      category: "technology",
      caption: "Cybernetic horizons. Upgraded the terminal configuration today. It's all about the dev environment workflow. 💻⚡ #cyberpunk #coder #setup #nerdlife",
      likes: 412,
      liked: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 7,
      username: "travel_bug",
      avatar: "assets/images/avatar_alice.png",
      time: "2 days ago",
      image: "canvas://travel-adventure",
      category: "travel",
      caption: "Lost in the golden hour dunes. Travel is not about the destination, it is about the journey. 🏜️✨ #travelblogger #desertsunset #goldenhour #aesthetic",
      likes: 1205,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "space_oddity", text: "Those color tones are unbelievable!", time: "1d ago" }
      ]
    },
    {
      id: 8,
      username: "aurora_borealis",
      avatar: "assets/images/avatar_alice.png",
      time: "3 days ago",
      image: "assets/images/post_aurora.png",
      category: "nature",
      caption: "Brave the cold, find the gold. Another night under the northern stars. 🏔️🌌 #auroraborealis #mountaineering #outdoors #polarlight",
      likes: 1845,
      liked: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 9,
      username: "cozy_coder",
      avatar: "assets/images/avatar_current.png",
      time: "4 days ago",
      image: "canvas://particles-flow",
      category: "technology",
      caption: "Interactive particle animation using standard JS requestAnimationFrame. Coding physics simulations is a therapeutic exercise. 💫⚛️ #vanillajs #creativecoding #codeart",
      likes: 1024,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "pixel_architect", text: "Super smooth frame rate! Is it on GitHub?", time: "3d ago" }
      ]
    },
    {
      id: 10,
      username: "space_oddity",
      avatar: "assets/images/avatar_current.png",
      time: "5 days ago",
      image: "assets/images/post_retro.png",
      category: "travel",
      caption: "Retro gaming night. Hooked up the old CRT monitor for that authentic scanline look. 🎮👾 #retro #gaming #arcade #aesthetic",
      likes: 582,
      liked: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 11,
      username: "pixel_architect",
      avatar: "assets/images/avatar_current.png",
      time: "6 days ago",
      image: "canvas://sunset-wave",
      category: "nature",
      caption: "Drawn purely with HTML5 Canvas. A generative sunset wave landscape. Mathematics + art = magic. 📐🌊 #generativeart #html5canvas #creativecoder #mathart",
      likes: 1302,
      liked: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 12,
      username: "cyber_junkie",
      avatar: "assets/images/avatar_alice.png",
      time: "1 week ago",
      image: "assets/images/post_cyberpunk.png",
      category: "technology",
      caption: "Glitching the system. Testing some new shader animations tonight. ⚡👾 #glitchart #cyberpunk #creativecode #experimental",
      likes: 673,
      liked: false,
      bookmarked: false,
      comments: []
    },
    // New categorized posts (13-18)
    {
      id: 13,
      username: "foodie_chef",
      avatar: "assets/images/avatar_alice.png",
      time: "3 hours ago",
      image: "canvas://food-sushi",
      category: "food",
      caption: "Aesthetic sushi rolls handcrafted with fresh tuna, avocado, and edible gold flakes. Food is an art form. 🍣🍱 #sushi #foodie #gourmet #chefmode #japanesefood",
      likes: 1152,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "pixel_architect", text: "This looks like a painting, almost too beautiful to eat!", time: "2h ago" }
      ]
    },
    {
      id: 14,
      username: "fashion_guru",
      avatar: "assets/images/avatar_alice.png",
      time: "1 day ago",
      image: "canvas://fashion-sketch",
      category: "fashion",
      caption: "Minimalist neutral linen layering for summer. Clean silhouettes and warm earth tones. 🧥👢 #streetwear #minimalistfashion #ootd #summerstyle #threads",
      likes: 982,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "alice_neon", text: "Obsessed with this linen trench!", time: "18h ago" }
      ]
    },
    {
      id: 15,
      username: "animal_lover",
      avatar: "assets/images/avatar_current.png",
      time: "12 hours ago",
      image: "canvas://animal-cat",
      category: "animals",
      caption: "Majestic forest cat basking in the golden filtering sunlight. Those eyes have seen some secrets. 🐱🌳 #cats #naturephotography #catsofinstagram #wildlife",
      likes: 1621,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "cozy_coder", text: "Look at those paws! So cute 😭", time: "10h ago" }
      ]
    },
    {
      id: 16,
      username: "travel_bug",
      avatar: "assets/images/avatar_alice.png",
      time: "1 day ago",
      image: "canvas://travel-plane",
      category: "travel",
      caption: "Chasing horizons at 35,000 feet. Flight path heading straight into the pastel pink sunrise. ✈️🌸 #wanderlust #windowseat #planeview #skyphotography",
      likes: 1450,
      liked: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 17,
      username: "foodie_chef",
      avatar: "assets/images/avatar_alice.png",
      time: "2 days ago",
      image: "canvas://food-dessert",
      category: "food",
      caption: "Deconstructed matcha lava cake with raspberry glaze. Sweet, earthy, and perfectly balanced. 🍵🍰 #matcha #dessert #pastrychef #sweettooth #gourmet",
      likes: 1310,
      liked: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 18,
      username: "animal_lover",
      avatar: "assets/images/avatar_current.png",
      time: "3 days ago",
      image: "canvas://animal-fox",
      category: "animals",
      caption: "Curious orange fox spotted in the snowy woodlands. A perfect quiet encounter. 🦊❄️ #fox #snow #wildlifephotography #naturelove #animals",
      likes: 1980,
      liked: false,
      bookmarked: false,
      comments: [
        { username: "aurora_borealis", text: "Stunning contrast of the orange fur against the snow!", time: "2d ago" }
      ]
    }
  ]
};

// Initialize App State purely in-memory
let appState = null;

function loadState() {
  if (appState) return appState;
  
  // Clone the default state into RAM
  appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  return appState;
}

function saveState() {
  // No-op: LocalStorage logic completely removed as per client constraints.
}

// Data Mutations/State Actions
const DB = {
  // Get entire state
  state() {
    return loadState();
  },

  // Get current user
  getCurrentUser() {
    return this.state().currentUser;
  },

  // Get posts
  getPosts() {
    return this.state().posts;
  },

  // Get single post
  getPost(id) {
    return this.state().posts.find(p => p.id === parseInt(id));
  },

  // Toggle Like on a Post
  toggleLike(postId) {
    const state = this.state();
    const post = state.posts.find(p => p.id === parseInt(postId));
    if (post) {
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      saveState();
      
      // Add notification if liked (and not liked by current user themselves)
      if (post.liked && post.username !== state.currentUser.username) {
        this.addNotification({
          type: "like",
          user: { username: state.currentUser.username, avatar: state.currentUser.avatar },
          target: "post",
          postId: post.id
        });
      }
    }
    return post;
  },

  // Toggle Bookmark
  toggleBookmark(postId) {
    const state = this.state();
    const post = state.posts.find(p => p.id === parseInt(postId));
    if (post) {
      post.bookmarked = !post.bookmarked;
      saveState();
    }
    return post;
  },

  // Add comment to post
  addComment(postId, text) {
    if (!text.trim()) return null;
    const state = this.state();
    const post = state.posts.find(p => p.id === parseInt(postId));
    if (post) {
      const comment = {
        username: state.currentUser.username,
        text: text.trim(),
        time: "Just now"
      };
      post.comments.push(comment);
      saveState();

      // Add notification if not current user's own post
      if (post.username !== state.currentUser.username) {
        this.addNotification({
          type: "comment",
          user: { username: state.currentUser.username, avatar: state.currentUser.avatar },
          text: text.trim(),
          target: "post",
          postId: post.id
        });
      }
      return comment;
    }
    return null;
  },

  // Add new post
  addPost(imageSrc, caption) {
    const state = this.state();
    const newPost = {
      id: Date.now(),
      username: state.currentUser.username,
      avatar: state.currentUser.avatar,
      time: "Just now",
      image: imageSrc || "canvas://gradient-mesh",
      category: "technology", // fallback
      caption: caption,
      likes: 0,
      liked: false,
      bookmarked: false,
      comments: []
    };
    state.posts.unshift(newPost);
    state.currentUser.postsCount += 1;
    saveState();
    return newPost;
  },

  // Toggle follow on suggested user
  toggleFollow(username) {
    const state = this.state();
    const user = state.suggestedUsers.find(u => u.username === username);
    if (user) {
      user.following = !user.following;
      state.currentUser.followingCount += user.following ? 1 : -1;
      saveState();
      
      if (user.following) {
        this.addNotification({
          type: "follow",
          user: { username: state.currentUser.username, avatar: state.currentUser.avatar },
          target: "profile"
        });
      }
    }
    return user;
  },

  // Get Chat Conversations
  getChats() {
    return this.state().chats;
  },

  // Get specific chat history
  getChat(userId) {
    return this.state().chats.find(c => c.id === userId);
  },

  // Send message in a chat
  sendMessage(userId, text) {
    if (!text.trim()) return null;
    const state = this.state();
    let chat = state.chats.find(c => c.id === userId);
    
    // Create chat if doesn't exist
    if (!chat) {
      const suggestion = state.suggestedUsers.find(u => u.username === userId);
      chat = {
        id: userId,
        user: {
          username: userId,
          name: suggestion ? suggestion.name : userId,
          avatar: suggestion ? suggestion.avatar : "assets/images/avatar_alice.png",
          status: "online"
        },
        messages: []
      };
      state.chats.push(chat);
    }

    const newMessage = {
      id: Date.now(),
      sender: "current",
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    chat.messages.push(newMessage);
    saveState();

    // Trigger mock automated reply after 1.5s for modern dynamic feel
    setTimeout(() => {
      this.receiveMockReply(userId);
    }, 1500);

    return newMessage;
  },

  // Automatic reply mock
  receiveMockReply(userId) {
    const state = this.state();
    const chat = state.chats.find(c => c.id === userId);
    if (chat) {
      const responses = [
        "That's interesting! Tell me more.",
        "Wow! I completely agree with you.",
        "Let me think about that and get back to you.",
        "Awesome! Let's sync up later today.",
        "Check out this repository: codealpha-social-platform.",
        "Perfect, thanks for sharing!"
      ];
      const randomReply = responses[Math.floor(Math.random() * responses.length)];
      const replyMessage = {
        id: Date.now() + 1,
        sender: userId,
        text: randomReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      chat.messages.push(replyMessage);
      saveState();

      // Trigger standard visual DOM updates via global listener if configured
      if (window.onNewMessageReceived) {
        window.onNewMessageReceived(userId, replyMessage);
      }
    }
  },

  // Update current user profile
  updateProfile(name, bio, website, avatarDataUrl) {
    const state = this.state();
    if (name) state.currentUser.name = name;
    if (bio !== undefined) state.currentUser.bio = bio;
    if (website !== undefined) state.currentUser.website = website;
    if (avatarDataUrl) {
      state.currentUser.avatar = avatarDataUrl;
      state.posts.forEach(post => {
        if (post.username === state.currentUser.username) {
          post.avatar = avatarDataUrl;
        }
      });
    }
    saveState();
    return state.currentUser;
  },

  // Add Notification
  addNotification({ type, user, text, target, postId }) {
    const state = this.state();
    const newNotification = {
      id: Date.now(),
      type,
      user,
      text,
      target,
      postId,
      time: "Just now",
      read: false
    };
    state.notifications.unshift(newNotification);
    saveState();
    return newNotification;
  },

  // Mark all notifications as read
  markAllNotificationsRead() {
    const state = this.state();
    state.notifications.forEach(n => n.read = true);
    saveState();
  },

  // Get notifications
  getNotifications() {
    return this.state().notifications;
  },

  // Clear Session Mock for auth pages
  isLoggedIn() {
    return sessionStorage.getItem("codealpha_logged_in") === "true";
  },

  login(username, password) {
    if (username.trim() && password.length >= 4) {
      sessionStorage.setItem("codealpha_logged_in", "true");
      sessionStorage.setItem("codealpha_username", username);
      
      const state = this.state();
      if (state.currentUser.username !== username) {
        state.currentUser.username = username;
        saveState();
      }
      return true;
    }
    return false;
  },

  logout() {
    sessionStorage.removeItem("codealpha_logged_in");
    sessionStorage.removeItem("codealpha_username");
  }
};

// Export to window object for global script access
window.DB = DB;
