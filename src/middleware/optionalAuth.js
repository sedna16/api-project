const { getSupabaseAnon } = require('../lib/supabase');
const { createError } = require('./errorHandler');

async function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    req.user = null;
    req.accessToken = null;
    return next();
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return next(createError(401, 'Invalid Authorization header format'));
  }

  const token = match[1].trim();
  if (!token) {
    return next(createError(401, 'Missing bearer token'));
  }

  const supabase = getSupabaseAnon();
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return next(createError(401, 'Invalid or expired token'));
  }

  req.accessToken = token;
  req.user = {
    id: data.user.id,
    email: data.user.email ?? null,
  };
  next();
}

module.exports = { optionalAuth };
