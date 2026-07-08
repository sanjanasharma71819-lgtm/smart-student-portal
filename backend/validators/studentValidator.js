const Joi = require('joi');

const studentSchema = Joi.object({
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
  course: Joi.string().required().messages({
    'string.empty': 'Course cannot be empty',
    'any.required': 'Course is required',
  }),
  age: Joi.number().integer().min(1).max(120).required().messages({
    'number.base': 'Age must be a number',
    'number.min': 'Age must be a positive integer',
    'number.max': 'Please enter a realistic age',
    'any.required': 'Age is required',
  }),
  address: Joi.string().min(5).max(150).required().messages({
    'string.empty': 'Address cannot be empty',
    'string.min': 'Address must be at least 5 characters long',
    'string.max': 'Address cannot exceed 150 characters',
    'any.required': 'Address is required',
  }),
});

module.exports = {
  studentSchema,
};
