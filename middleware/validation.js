const { body, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

// User registration validation rules
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').matches(/^[0-9]{10}$/).withMessage('Please provide a valid 10-digit phone number')
];

// User login validation rules
const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required')
];

// Order creation validation rules
const orderValidation = [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('deliveryDetails.name').trim().notEmpty().withMessage('Delivery name is required'),
  body('deliveryDetails.phone').matches(/^[0-9]{10}$/).withMessage('Valid 10-digit phone number required'),
  body('deliveryDetails.address.street').trim().notEmpty().withMessage('Street address is required'),
  body('deliveryDetails.address.city').trim().notEmpty().withMessage('City is required'),
  body('deliveryDetails.address.state').trim().notEmpty().withMessage('State is required'),
  body('deliveryDetails.address.zipCode').trim().notEmpty().withMessage('Zip code is required')
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  orderValidation
};
