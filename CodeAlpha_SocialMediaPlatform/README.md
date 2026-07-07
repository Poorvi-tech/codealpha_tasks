# CodeAlpha Social Media Platform 🚀

A modern, full-stack, responsive Social Media Web Application built as an internship project for CodeAlpha. The platform features an Instagram/Threads-inspired dark-mode aesthetic with a fully integrated MERN stack (MongoDB, Express.js, Vanilla HTML/JS/CSS, Node.js) backend.

![CodeAlpha Project](https://img.shields.io/badge/Project-CodeAlpha_Internship-blueviolet?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production_Ready-success?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Tech_Stack-MERN-333333?style=for-the-badge&logo=mongodb)

---

## ✨ Project Features

### **Frontend Interface**
- **Modern UI/UX:** Clean, premium design with a native dark mode, smooth micro-interactions, and glassmorphism elements.
- **Fully Responsive:** Adaptive layouts with Desktop Sidebar and Mobile Bottom Navigation.
- **Asynchronous Data Handling:** Real-time feedback with Toast notifications and loading spinners.
- **Dynamic Views:** Client-side hash routing for instantaneous page transitions.

### **Backend & APIs**
- **Robust MVC Architecture:** Clean separation of concerns (Models, Views, Controllers).
- **JWT Authentication:** Secure user registration and login with encrypted tokens and protected routes.
- **RESTful Endpoints:** Comprehensive API for handling Posts, Comments, Follows, and User Search.
- **Data Validation:** Strict payload validation using `express-validator` and Mongoose Schemas.
- **Security Best Practices:** Password hashing (`bcryptjs`), CORS configuration, and proper error handling.

---

## 📸 Screenshots

*(Replace these placeholders with actual screenshots of your application)*

| Home Feed | User Profile |
| :---: | :---: |
| ![Home Feed](assets/images/placeholder_feed.png) | ![User Profile](assets/images/placeholder_profile.png) |
| **Create Post** | **Explore Page** |
| ![Create Post](assets/images/placeholder_create.png) | ![Explore](assets/images/placeholder_explore.png) |

---

## 📂 Folder Structure

```text
CodeAlpha_SocialMediaPlatform/
├── assets/                  # Frontend Static Assets
│   ├── css/                 # Vanilla CSS stylesheets
│   ├── images/              # Avatars, Posts, and UI icons
│   └── js/                  # Frontend Logic (Services, Router, API proxy)
│       ├── api.js           # Fetch wrapper and JWT handler
│       ├── config.js        # Environment detection (Local vs Prod)
│       ├── router.js        # Hash-based SPA router
│       └── views.js         # Async view renderers
├── backend/                 # Node.js Express API
│   ├── config/              # MongoDB connection
│   ├── controllers/         # Route logic
│   ├── middleware/          # JWT Auth, Multer, Error handlers
│   ├── models/              # Mongoose DB Schemas
│   ├── routes/              # Express API Routes
│   ├── uploads/             # Local storage for development images
│   ├── package.json         # Backend Dependencies
│   └── server.js            # Entry Point
├── index.html               # Main SPA Entry Point
├── .env.example             # Environment Variable Template
├── Postman_Collection.json  # API Testing Collection
└── README.md                # Project Documentation
```

---

## ⚙️ Installation & Local Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local instance or Atlas Cluster)
- VSCode (with Live Server extension recommended)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/CodeAlpha_SocialMediaPlatform.git
cd CodeAlpha_SocialMediaPlatform
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
*Configure your `.env` file with your `MONGO_URI` and a secret `JWT_SECRET`.*

```bash
# Start the backend server (runs on port 5000 by default)
npm run dev
```

### 3. Frontend Setup
1. Open the root directory (`CodeAlpha_SocialMediaPlatform`) in your code editor.
2. Ensure `backend` is running on `http://localhost:5000`.
3. Launch `index.html` using a local web server (e.g., Live Server in VSCode).
4. The frontend will automatically detect the `localhost` environment and route API calls appropriately.

---

## 🔑 Environment Variables

Create a `.env` file in the `backend/` directory using the provided `.env.example`:

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | API Server Port | `5000` |
| `MONGO_URI` | MongoDB Connection String | `mongodb://127.0.0.1:27017/social` |
| `JWT_SECRET` | Secret key for JWT signing | `your_super_secret_key_123` |
| `JWT_EXPIRES_IN` | Token validity duration | `7d` |

---

## 📡 API Documentation

Base URL: `/api`

| Module | Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- | :---: |
| **Auth** | `POST` | `/auth/register` | Register a new user | ❌ |
| | `POST` | `/auth/login` | Authenticate user | ❌ |
| | `GET` | `/auth/profile` | Get current user | ✅ |
| **Users** | `GET` | `/users/search?q=` | Search users | ❌ |
| | `POST` | `/users/:id/follow` | Follow a user | ✅ |
| **Posts** | `GET` | `/posts` | Get Feed (Paginated) | ❌ |
| | `POST` | `/posts` | Create Post | ✅ |
| | `POST` | `/posts/:id/like`| Like Post | ✅ |
| **Comments**| `POST` | `/comments/:id`| Add Comment | ✅ |

*For detailed payload structures, refer to the included Postman Collection.*

---

## 🌍 Deployment Steps

### Frontend Deployment (Vercel)
1. Push your code to a GitHub repository.
2. Log into [Vercel](https://vercel.com/) and create a new project.
3. Select your GitHub repository.
4. Set the Root Directory to the main project folder.
5. Deploy. (The `config.js` will automatically route to the Render backend when deployed).

### Backend Deployment (Render)
1. Log into [Render](https://render.com/) and create a new "Web Service".
2. Connect your GitHub repository.
3. Set the Root Directory to `backend`.
4. Set the Build Command to `npm install`.
5. Set the Start Command to `npm start`.
6. Add your Environment Variables (`MONGO_URI`, `JWT_SECRET`).
7. Deploy. (Note: Render's free tier spins down after inactivity. The frontend contains a "cold start" ping to wake it up).

### Database (MongoDB Atlas)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Whitelist `0.0.0.0/0` in Network Access for Render compatibility.
3. Get your connection string and add it to your Render Environment Variables.

---

## 🛠️ Optimizations & Accessibility
- **Performance:** Asynchronous data fetching, lazy loading for views, minimized DOM repaints.
- **Security:** Helmet/CORS protection, bcrypt password hashing, JWT stateless sessions.
- **Accessibility:** Semantic HTML5 tags (`<main>`, `<nav>`, `<article>`), ARIA labels for buttons, high contrast dark-mode theme.

---
*Developed by [Your Name] for the CodeAlpha Internship Program.*
