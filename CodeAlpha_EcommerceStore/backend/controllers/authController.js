const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const generateToken = require('../utils/generateToken');
const asyncHandler = require('../utils/asyncHandler');

function createToken(user) {
  return generateToken({ id: user._id, role: user.role, email: user.email });
}

const registerUser = asyncHandler(async (req, res, next) => {
  const { firstName, lastName, email, phone, password } = req.body;

  if (!firstName || !lastName || !email || !phone || !password) {
    return next(new ApiError(400, 'Please fill in all required fields'));
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new ApiError(409, 'Email already registered'));
  }

  const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  if (!strongPassword.test(password)) {
    return next(new ApiError(400, 'Password must be at least 8 characters and include uppercase, lowercase, number, and symbol'));
  }

  const phoneRegex = /^\+?[0-9\s-]{7,15}$/;
  if (!phoneRegex.test(phone)) {
    return next(new ApiError(400, 'Please provide a valid phone number'));
  }

  const user = await User.create({ firstName, lastName, email, phone, password });
  const token = createToken(user);

  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return ApiResponse.success(res, 'User registered successfully', { user, token }, 201);
});

const loginUser = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ApiError(400, 'Email and password are required'));
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new ApiError(401, 'Invalid email or password'));
  }

  const token = createToken(user);
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return ApiResponse.success(res, 'User logged in successfully', { user, token });
});

const logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie('token');
  return ApiResponse.success(res, 'User logged out successfully');
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    return ApiResponse.error(res, 'User not found', 404);
  }
  return ApiResponse.success(res, 'Current user fetched', { user });
});

const updateProfile = asyncHandler(async (req, res, next) => {
  const { firstName, lastName, phone, address, city, state, country, zip, avatar } = req.body;
  const user = await User.findById(req.user.id);

  if (!user) {
    return next(new ApiError(404, 'User not found'));
  }

  if (firstName) user.firstName = firstName;
  if (lastName) user.lastName = lastName;
  if (phone) user.phone = phone;
  if (address !== undefined) user.address = address;
  if (city !== undefined) user.city = city;
  if (state !== undefined) user.state = state;
  if (country !== undefined) user.country = country;
  if (zip !== undefined) user.zip = zip;
  if (avatar !== undefined) user.avatar = avatar;

  await user.save();
  return ApiResponse.success(res, 'Profile updated successfully', { user });
});

const changePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return next(new ApiError(400, 'Current and new password are required'));
  }

  const user = await User.findById(req.user.id).select('+password');
  if (!user) {
    return next(new ApiError(404, 'User not found'));
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return next(new ApiError(401, 'Current password is incorrect'));
  }

  const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  if (!strongPassword.test(newPassword)) {
    return next(new ApiError(400, 'New password must be at least 8 characters and include uppercase, lowercase, number, and symbol'));
  }

  user.password = newPassword;
  await user.save();
  return ApiResponse.success(res, 'Password changed successfully');
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return ApiResponse.error(res, 'Email is required', 400);
  }

  const user = await User.findOne({ email });
  if (!user) {
    return ApiResponse.success(res, 'If an account exists, a reset link has been sent');
  }

  const resetToken = Math.random().toString(36).slice(2, 10);
  user.passwordResetToken = resetToken;
  user.passwordResetExpires = Date.now() + 60 * 60 * 1000;
  await user.save();

  return ApiResponse.success(res, 'If an account exists, a reset link has been sent', { resetToken });
});

const resetPassword = asyncHandler(async (req, res, next) => {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) {
    return next(new ApiError(400, 'Reset token and new password are required'));
  }

  const user = await User.findOne({ passwordResetToken: token, passwordResetExpires: { $gt: Date.now() } });
  if (!user) {
    return next(new ApiError(400, 'Invalid or expired reset token'));
  }

  const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  if (!strongPassword.test(newPassword)) {
    return next(new ApiError(400, 'Password must be at least 8 characters and include uppercase, lowercase, number, and symbol'));
  }

  user.password = newPassword;
  user.passwordResetToken = null;
  user.passwordResetExpires = null;
  await user.save();

  return ApiResponse.success(res, 'Password reset successfully');
});

const deleteAccount = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    return next(new ApiError(404, 'User not found'));
  }

  await user.deleteOne();
  res.clearCookie('token');
  return ApiResponse.success(res, 'Account deleted successfully');
});

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  deleteAccount,
};
