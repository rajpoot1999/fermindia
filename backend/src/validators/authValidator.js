/**
 * Joi schemas for auth endpoints.
 */

const Joi = require('joi');

const signupSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().lowercase().email().required(),
  phone: Joi.string().trim().pattern(/^[+0-9\s-]{7,20}$/).optional(),
  password: Joi.string().min(8).max(128).required(),
  role: Joi.string().valid('customer', 'designer').default('customer'),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
});

const refreshSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

module.exports = { signupSchema, loginSchema, refreshSchema };
