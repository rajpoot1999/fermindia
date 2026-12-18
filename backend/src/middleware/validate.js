/**
 * Validate req.body / req.query / req.params against a Joi schema.
 *
 * Usage:
 *   router.post('/signup', validate(signupSchema), controller.signup)
 */

const ApiError = require('../utils/ApiError');

module.exports = (schema, property = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[property], {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const details = error.details.map((d) => ({
      field: d.path.join('.'),
      message: d.message,
    }));
    return next(ApiError.badRequest('Validation failed', details));
  }

  req[property] = value;
  next();
};
