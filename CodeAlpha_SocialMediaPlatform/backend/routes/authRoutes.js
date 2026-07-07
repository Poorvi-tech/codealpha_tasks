const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  getProfile,
  updateProfile
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { uploadProfileFields } = require('../middleware/upload');
const {
  validate,
  registerRules,
  loginRules,
  updateProfileRules
} = require('../middleware/validator');

// Public routes
router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);
router.post('/logout', logout);

// Protected routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, uploadProfileFields, updateProfileRules, validate, updateProfile);

module.exports = router;
