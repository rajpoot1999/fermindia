/**
 * Auth business logic.
 */

const { User } = require('../models');
const ApiError = require('../utils/ApiError');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require('../utils/jwt');

async function signup({ name, email, phone, password, role }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw ApiError.conflict('An account with this email already exists');

  const password_hash = await User.hashPassword(password);
  const user = await User.create({
    name,
    email,
    phone,
    password_hash,
    role,
  });

  return { user: user.toSafeJSON(), ...issueTokens(user) };
}

async function login({ email, password }) {
  const user = await User.scope('withPassword').findOne({ where: { email } });
  if (!user) throw ApiError.unauthorized('Invalid email or password');
  if (!user.is_active) throw ApiError.forbidden('Account is disabled');

  const ok = await user.verifyPassword(password);
  if (!ok) throw ApiError.unauthorized('Invalid email or password');

  user.last_login_at = new Date();
  await user.save();

  return { user: user.toSafeJSON(), ...issueTokens(user) };
}

async function refresh({ refreshToken }) {
  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const user = await User.findByPk(decoded.sub);
  if (!user || !user.is_active) throw ApiError.unauthorized('User not found');

  return issueTokens(user);
}

function issueTokens(user) {
  const payload = { sub: user.id, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

module.exports = { signup, login, refresh };
