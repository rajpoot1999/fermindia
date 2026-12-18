/**
 * Auth HTTP controllers — thin layer over authService.
 */

const authService = require('../services/authService');

exports.signup = async (req, res, next) => {
  try {
    const result = await authService.signup(req.body);
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    res.json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

exports.refresh = async (req, res, next) => {
  try {
    const tokens = await authService.refresh(req.body);
    res.json({
      success: true,
      message: 'Tokens refreshed',
      data: tokens,
    });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res) => {
  res.json({
    success: true,
    data: { user: req.user.toSafeJSON() },
  });
};

exports.logout = async (req, res) => {
  // With pure JWT, logout is handled client-side by discarding tokens.
  // When refresh-token rotation / blacklist is added, revoke here.
  res.json({ success: true, message: 'Logged out' });
};
