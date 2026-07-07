const express = require('express');
const cors = require('cors');
const path = require('path');

// Import route modules
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');
const userRoutes = require('./routes/userRoutes');

// Import error handler middleware
const errorHandler = require('./middleware/error');

// Initialize Express app
const app = express();

// ======================== MIDDLEWARE ========================

// Enable CORS for all origins (configurable for production)
app.use(cors({
  origin: [
    'http://localhost:5500', 
    'http://127.0.0.1:5500',
    'http://localhost:3000',
    'https://socialmedia-platform-rose.vercel.app'
  ],
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files as static assets
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ======================== API ROUTES ========================

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);

// ======================== HEALTH CHECK ========================

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CodeAlpha Social Media Platform API is running',
    timestamp: new Date().toISOString()
  });
});

// ======================== 404 HANDLER ========================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// ======================== ERROR HANDLER ========================

app.use(errorHandler);

module.exports = app;
