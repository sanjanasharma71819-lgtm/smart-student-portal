const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.empty': 'Name cannot be empty',
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name cannot exceed 50 characters',
    'any.required': 'Name is required',
  }),
  email: Joi.string().email().required().messages({
    'string.empty': 'Email cannot be empty',
    'string.email': 'Please enter a valid email address',
    'any.required': 'Email is required',
  }),
  phone: Joi.string().regex(/^\+?[1-9]\d{1,14}$|^\d{10}$/).required().messages({
    'string.empty': 'Phone number cannot be empty',
    'string.pattern.base': 'Please enter a valid phone number (10-15 digits)',
    'any.required': 'Phone number is required',
  }),
  password: Joi.string()
    .min(6)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/)
    .required()
    .messages({
      'string.empty': 'Password cannot be empty',
      'string.min': 'Password must be at least 6 characters long',
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      'any.required': 'Password is required',
    }),
  confirmPassword: Joi.string().required().valid(Joi.ref('password')).messages({
    'string.empty': 'Confirm password cannot be empty',
    'any.only': 'Passwords do not match',
    'any.required': 'Confirm password is required',
  }),
  course: Joi.string().required().messages({
    'string.empty': 'Please select a course',
    'any.required': 'Course is required',
  }),
  role: Joi.string().valid('admin', 'student').default('student'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.empty': 'Email cannot be empty',
    'string.email': 'Please enter a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'string.empty': 'Password cannot be empty',
    'any.required': 'Password is required',
  }),
});

const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(50).messages({
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name cannot exceed 50 characters',
  }),
  email: Joi.string().email().messages({
    'string.email': 'Please enter a valid email address',
  }),
  phone: Joi.string().regex(/^\+?[1-9]\d{1,14}$|^\d{10}$/).messages({
    'string.pattern.base': 'Please enter a valid phone number (10-15 digits)',
  }),
  role: Joi.string().valid('admin', 'student'),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema,
};
