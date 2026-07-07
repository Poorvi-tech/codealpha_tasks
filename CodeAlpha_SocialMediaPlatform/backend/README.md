# CodeAlpha Social Media Platform - Backend API

A RESTful API backend for a modern social media platform built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**. Follows a clean **MVC architecture** with JWT authentication, input validation, image uploads, and comprehensive error handling.

---

## 📁 Folder Structure

```
backend/
├── config/
│   └── db.js                   # MongoDB connection config
├── controllers/
│   ├── authController.js       # Register, Login, Logout, Profile
│   ├── postController.js       # CRUD for posts + search
│   ├── commentController.js    # Add, Delete, List comments
│   ├── likeController.js       # Like / Unlike posts
│   └── userController.js       # Follow, Unfollow, Search users
├── middleware/
│   ├── auth.js                 # JWT route protection
│   ├── error.js                # Centralized error handler
│   ├── upload.js               # Multer image upload config
│   └── validator.js            # Express-validator rules
├── models/
│   ├── User.js                 # User schema
│   ├── Post.js                 # Post schema
│   └── Comment.js              # Comment schema
├── routes/
│   ├── authRoutes.js           # Auth endpoints
│   ├── postRoutes.js           # Post + Like endpoints
│   ├── commentRoutes.js        # Comment endpoints
│   └── userRoutes.js           # User + Follow endpoints
├── uploads/                    # Uploaded images storage
├── utils/
│   └── jwt.js                  # JWT sign & verify helpers
├── server.js                   # Server entry point
├── app.js                      # Express app configuration
├── package.json                # Dependencies
├── .env                        # Environment variables
├── .env.example                # Environment template
└── README.md                   # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ installed
- **MongoDB** running locally or a MongoDB Atlas connection string
- **npm** or **yarn** package manager

### Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment template and configure
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
```

### Environment Variables

| Variable       | Description                          | Default                                         |
|----------------|--------------------------------------|-------------------------------------------------|
| `PORT`         | Server port                          | `5000`                                          |
| `MONGO_URI`    | MongoDB connection string            | `mongodb://127.0.0.1:27017/codealpha_social`    |
| `JWT_SECRET`   | Secret key for JWT signing           | (set a strong random string)                    |
| `JWT_EXPIRES_IN` | Token expiry duration              | `7d`                                            |

### Running the Server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

You should see:
```
=========================================
  CodeAlpha Social Media Platform API
  Server running on port 5000
  Environment: development
  Health: http://localhost:5000/api/health
=========================================
```

---

## 📡 API Endpoints

### Health Check

| Method | Endpoint       | Description              |
|--------|----------------|--------------------------|
| GET    | `/api/health`  | Check if API is running  |

---

### 🔐 Authentication (`/api/auth`)

| Method | Endpoint             | Access  | Description                    |
|--------|----------------------|---------|--------------------------------|
| POST   | `/api/auth/register` | Public  | Register a new user            |
| POST   | `/api/auth/login`    | Public  | Login and receive JWT token    |
| POST   | `/api/auth/logout`   | Public  | Logout (client discards token) |
| GET    | `/api/auth/profile`  | Private | Get current user's profile     |
| PUT    | `/api/auth/profile`  | Private | Update profile & upload images |

---

### 📝 Posts (`/api/posts`)

| Method | Endpoint                  | Access  | Description                  |
|--------|---------------------------|---------|------------------------------|
| POST   | `/api/posts`              | Private | Create post (with image)     |
| GET    | `/api/posts`              | Public  | Get all posts (paginated)    |
| GET    | `/api/posts/search?q=`    | Public  | Search posts by caption      |
| GET    | `/api/posts/:id`          | Public  | Get single post              |
| GET    | `/api/posts/user/:userId` | Public  | Get posts by a specific user |
| PUT    | `/api/posts/:id`          | Private | Update post caption          |
| DELETE | `/api/posts/:id`          | Private | Delete post + its comments   |
| POST   | `/api/posts/:id/like`     | Private | Like a post                  |
| POST   | `/api/posts/:id/unlike`   | Private | Unlike a post                |

---

### 💬 Comments (`/api/comments`)

| Method | Endpoint                 | Access  | Description                   |
|--------|--------------------------|---------|-------------------------------|
| GET    | `/api/comments/:postId`  | Public  | Get all comments for a post   |
| POST   | `/api/comments/:postId`  | Private | Add comment to a post         |
| DELETE | `/api/comments/:id`      | Private | Delete comment (owner/author) |

---

### 👥 Users (`/api/users`)

| Method | Endpoint                    | Access  | Description              |
|--------|-----------------------------|---------|--------------------------|
| GET    | `/api/users/search?q=`      | Public  | Search users by name     |
| GET    | `/api/users/:id`            | Public  | Get user's public profile|
| POST   | `/api/users/:id/follow`     | Private | Follow a user            |
| POST   | `/api/users/:id/unfollow`   | Private | Unfollow a user          |
| GET    | `/api/users/:id/followers`  | Public  | Get followers list       |
| GET    | `/api/users/:id/following`  | Public  | Get following list       |

---

## 🧪 Postman Testing Guide

### Step 1: Register a User

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Alex Rivera",
  "username": "pixel_architect",
  "email": "alex@codealpha.dev",
  "password": "Test@123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "_id": "...",
    "name": "Alex Rivera",
    "username": "pixel_architect",
    "email": "alex@codealpha.dev"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

> ⚠️ **Copy the `token` value.** You will use it as a Bearer token for all protected routes.

---

### Step 2: Login

```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "alex@codealpha.dev",
  "password": "Test@123"
}
```

---

### Step 3: Register a Second User (for follow/interaction testing)

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Alice Neon",
  "username": "alice_neon",
  "email": "alice@codealpha.dev",
  "password": "Test@123"
}
```

---

### Step 4: Get Your Profile (Protected)

```
GET http://localhost:5000/api/auth/profile
Authorization: Bearer <YOUR_TOKEN>
```

---

### Step 5: Update Profile (Protected, with images)

```
PUT http://localhost:5000/api/auth/profile
Authorization: Bearer <YOUR_TOKEN>
Content-Type: multipart/form-data

Fields:
  name: "Alex Rivera Updated"
  bio: "Full-stack developer & content creator ✨"
  profileImage: [file upload]
  coverImage: [file upload]
```

---

### Step 6: Create a Post (Protected)

```
POST http://localhost:5000/api/posts
Authorization: Bearer <YOUR_TOKEN>
Content-Type: multipart/form-data

Fields:
  caption: "Exploring the neon streets at midnight 🌃 #cyberpunk #nightlife"
  image: [file upload]
```

---

### Step 7: Get All Posts (Feed)

```
GET http://localhost:5000/api/posts
GET http://localhost:5000/api/posts?page=1&limit=10
```

---

### Step 8: Get Single Post

```
GET http://localhost:5000/api/posts/<POST_ID>
```

---

### Step 9: Update Post Caption

```
PUT http://localhost:5000/api/posts/<POST_ID>
Authorization: Bearer <YOUR_TOKEN>
Content-Type: application/json

{
  "caption": "Updated caption with new hashtags #photography"
}
```

---

### Step 10: Like a Post

```
POST http://localhost:5000/api/posts/<POST_ID>/like
Authorization: Bearer <YOUR_TOKEN>
```

---

### Step 11: Unlike a Post

```
POST http://localhost:5000/api/posts/<POST_ID>/unlike
Authorization: Bearer <YOUR_TOKEN>
```

---

### Step 12: Add a Comment

```
POST http://localhost:5000/api/comments/<POST_ID>
Authorization: Bearer <YOUR_TOKEN>
Content-Type: application/json

{
  "comment": "This is absolutely stunning! 🔥"
}
```

---

### Step 13: Get Comments for a Post

```
GET http://localhost:5000/api/comments/<POST_ID>
```

---

### Step 14: Delete a Comment

```
DELETE http://localhost:5000/api/comments/<COMMENT_ID>
Authorization: Bearer <YOUR_TOKEN>
```

---

### Step 15: Follow a User

```
POST http://localhost:5000/api/users/<TARGET_USER_ID>/follow
Authorization: Bearer <YOUR_TOKEN>
```

---

### Step 16: Unfollow a User

```
POST http://localhost:5000/api/users/<TARGET_USER_ID>/unfollow
Authorization: Bearer <YOUR_TOKEN>
```

---

### Step 17: Get Followers/Following

```
GET http://localhost:5000/api/users/<USER_ID>/followers
GET http://localhost:5000/api/users/<USER_ID>/following
```

---

### Step 18: Search Users

```
GET http://localhost:5000/api/users/search?q=alex
```

---

### Step 19: Search Posts

```
GET http://localhost:5000/api/posts/search?q=cyberpunk
```

---

### Step 20: Delete a Post

```
DELETE http://localhost:5000/api/posts/<POST_ID>
Authorization: Bearer <YOUR_TOKEN>
```

---

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed with `bcryptjs` (10 salt rounds) before storage
- **JWT Authentication**: Stateless token-based auth with configurable expiry
- **Protected Routes**: Middleware guards ensure only authenticated users access private endpoints
- **Input Validation**: `express-validator` validates all request bodies before processing
- **Duplicate Checks**: Username and email uniqueness is enforced at both schema and controller level
- **Error Handling**: Centralized error middleware catches Mongoose, JWT, and runtime errors
- **File Filtering**: Only image file types (JPEG, PNG, WEBP, GIF) are accepted, 5MB size limit

---

## 🌐 Frontend Integration

This backend is integrated with the vanilla JS frontend via the following service files located in `assets/js/`:
1. `config.js`: Detects environment and automatically switches between localhost and Render URLs.
2. `api.js`: Fetch wrapper that handles JWT attachment, JSON parsing, error throwing, and 401 token expiry routing. Includes a cold-start ping for Render.
3. `authService.js`: Registration, Login, Logout, and Profile updates.
4. `postService.js`: Feed, Posts, Likes, and Comments.
5. `userService.js`: Follows, Followers, and User Search.
6. `data.js` (Adapter): Proxies synchronous-style calls into async backend service calls to minimize massive view rewrites while fully utilizing the MongoDB database.

## 🚀 Deployment Notes

### Frontend (Vercel)
1. Hosted at: `https://socialmedia-platform-rose.vercel.app`
2. Environment detection is automatic. `config.js` checks `window.location.hostname` to route to the production API.

### Backend (Render)
1. Hosted at: `https://socialmedia-platform-bckm.onrender.com`
2. **Cold Starts:** Since this runs on Render's free tier, the backend spins down after inactivity. The frontend (`api.js`) sends a `ping()` on load. If it takes longer than 2 seconds, it shows a Toast notification letting the user know the server is waking up (which can take ~50s).
3. **CORS:** The backend is explicitly configured to accept requests from both `localhost` and the `vercel.app` domain.

---

## 📦 Dependencies

| Package             | Purpose                       |
|---------------------|-------------------------------|
| `express`           | Web framework                 |
| `mongoose`          | MongoDB ODM                   |
| `jsonwebtoken`      | JWT token generation & verify |
| `bcryptjs`          | Password hashing              |
| `cors`              | Cross-origin resource sharing |
| `dotenv`            | Environment variable loading  |
| `multer`            | File upload handling          |
| `express-validator` | Input validation              |
| `nodemon`           | Dev server auto-restart       |

---

## 📄 License

ISC © CodeAlpha Developer
