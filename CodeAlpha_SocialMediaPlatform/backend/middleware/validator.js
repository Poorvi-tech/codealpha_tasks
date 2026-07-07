const { body, validationResult } = require('express-validator');

/**
 * Middleware that checks for validation errors from express-validator chains
 * and returns 400 with structured error messages if any are found.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// ======================== VALIDATION RULE SETS ========================

const registerRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Display name is required'),
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
];

const loginRules = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const updateProfileRules = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Display name cannot be empty'),
  body('bio')
    .optional()
    .isLength({ max: 150 })
    .withMessage('Bio cannot exceed 150 characters'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email address')
];

const postRules = [
  body('caption')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Caption cannot exceed 1000 characters')
];

const commentRules = [
  body('comment')
    .trim()
    .notEmpty()
    .withMessage('Comment text is required')
    .isLength({ max: 500 })
    .withMessage('Comment text cannot exceed 500 characters')
];

module.exports = {
  validate,
  registerRules,
  loginRules,
  updateProfileRules,
  postRules,
  commentRules
};
