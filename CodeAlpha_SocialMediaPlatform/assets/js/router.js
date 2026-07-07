/**
 * CodeAlpha Social Media Platform - Hash Router
 * Orchestrates views rendering based on location.hash changes.
 */

const Router = {
  routes: {},
  appContent: null,

  init(routesMap) {
    this.routes = routesMap;
    this.appContent = document.getElementById("app-content");

    // Listen to hash changes and initial page load
    window.addEventListener("hashchange", () => this.handleRouting());
    window.addEventListener("load", () => this.handleRouting());
  },

  async handleRouting() {
    let hash = window.location.hash || "#home";
    
    // Clean trailing slashes or queries if any
    if (hash.includes("?")) {
      hash = hash.split("?")[0];
    }

    const isLoggedIn = window.authService.isLoggedIn();

    // Route Protection / Auth Lock Check
    if (!isLoggedIn && hash !== "#login" && hash !== "#register") {
      window.location.hash = "#login";
      return;
    }

    if (isLoggedIn && (hash === "#login" || hash === "#register")) {
      window.location.hash = "#home";
      return;
    }

    // Parse Route and Dynamic Params (e.g., #post/1, #messages/alice_neon)
    const routeData = this.parseRoute(hash);
    const handler = this.routes[routeData.path] || this.routes["#404"];

    // Render the layout elements visibility based on auth
    this.updateShellLayout(isLoggedIn, routeData.path);

    // Call the matching page renderer
    if (handler) {
      // Execute the HTML generator
      const htmlContent = handler(routeData.params);
      
      // Inject into main container
      this.appContent.innerHTML = htmlContent;

      // Update Navigation menu highlights
      this.highlightNavLinks(routeData.path);

      // Trigger post-render callbacks for interactions
      this.triggerPostRender(routeData.path, routeData.params);
    }
  },

  parseRoute(hash) {
    // E.g. "#post/1" -> path: "#post/:id", params: { id: "1" }
    // E.g. "#messages/alice" -> path: "#messages/:user", params: { user: "alice" }
    
    const parts = hash.split("/");
    const basePath = parts[0]; // e.g. "#post" or "#messages" or "#home"
    
    if (parts.length > 1) {
      if (basePath === "#post") {
        return {
          path: "#post/:id",
          params: { id: parts[1] }
        };
      }
      if (basePath === "#messages") {
        return {
          path: "#messages/:userId",
          params: { userId: parts[1] }
        };
      }
      if (basePath === "#profile") {
        return {
          path: "#profile/:username",
          params: { username: parts[1] }
        };
      }
      if (basePath === "#explore") {
        return {
          path: "#explore/:category",
          params: { category: parts[1] }
        };
      }
    }

    return {
      path: basePath,
      params: {}
    };
  },

  updateShellLayout(isLoggedIn, currentPath) {
    const sidebar = document.getElementById("sidebar-nav");
    const bottomNav = document.getElementById("mobile-bottom-nav");
    const mobileHeader = document.getElementById("mobile-header");
    const appShell = document.getElementById("app-shell");

    if (isLoggedIn) {
      // Show navigation panels
      if (sidebar) sidebar.style.display = "flex";
      if (bottomNav) bottomNav.style.display = "flex";
      if (mobileHeader) mobileHeader.style.display = "flex";
      
      if (appShell) {
        appShell.classList.remove("auth-layout");
        appShell.classList.add("app-layout");
      }
    } else {
      // Hide navigation panels on Login/Register
      if (sidebar) sidebar.style.display = "none";
      if (bottomNav) bottomNav.style.display = "none";
      if (mobileHeader) mobileHeader.style.display = "none";
      
      if (appShell) {
        appShell.classList.remove("app-layout");
        appShell.classList.add("auth-layout");
      }
    }
  },

  highlightNavLinks(activePath) {
    // Select all links with data-route
    const navLinks = document.querySelectorAll("[data-route]");
    navLinks.forEach(link => {
      const routeValue = link.getAttribute("data-route");
      // Match base path (e.g. link for #messages highlights even if #messages/alice is open)
      if (activePath.startsWith(routeValue)) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  },

  triggerPostRender(routePath, params) {
    // Dispatch page-specific initialization hook
    setTimeout(() => {
      const eventName = `page:rendered:${routePath}`;
      const event = new CustomEvent(eventName, { detail: params });
      window.dispatchEvent(event);
      
      // Also dispatch a general post-render event
      window.dispatchEvent(new CustomEvent("page:any:rendered"));
    }, 50);
  }
};

window.Router = Router;
