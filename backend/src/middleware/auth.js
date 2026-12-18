/**
 * JWT authentication + role-based authorization middleware.
 */

const { verifyAccessToken } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');
const { User } = require('../models');

/**
 * Verify the Bearer token and attach the user to req.user.
 */
const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      return next(ApiError.unauthorized('Missing or malformed Authorization header'));
    }

    const token = header.slice(7);
    const decoded = verifyAccessToken(token);

    const user = await User.findByPk(decoded.sub);
    if (!user || !user.is_active) {
      return next(ApiError.unauthorized('User no longer exists or is disabled'));
    }

    req.user = user;
    req.token = decoded;
    next();
  } catch (err) {
    next(err);
  }
};

/**
 * Restrict route to one or more roles.
 *
 *   router.get('/admin/stats', authenticate, authorize('admin'), handler)
 */
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user) return next(ApiError.unauthorized('Not authenticated'));
  if (!allowedRoles.includes(req.user.role)) {
    return next(ApiError.forbidden('Insufficient permissions'));
  }
  next();
};

module.exports = { authenticate, authorize };
