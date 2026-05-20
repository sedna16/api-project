const { createError } = require('./errorHandler');

function validate(schemas) {
  return (req, res, next) => {
    try {
      if (schemas.body) {
        req.body = schemas.body.parse(req.body);
      }
      if (schemas.query) {
        req.query = schemas.query.parse(req.query);
      }
      next();
    } catch (err) {
      if (err.name === 'ZodError') {
        return next(
          createError(400, 'Validation failed', err.flatten())
        );
      }
      next(err);
    }
  };
}

module.exports = { validate };
