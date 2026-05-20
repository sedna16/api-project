function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const env = {
  get supabaseUrl() {
    return requireEnv('SUPABASE_URL');
  },
  get supabaseAnonKey() {
    return requireEnv('SUPABASE_ANON_KEY');
  },
  get supabaseServiceRoleKey() {
    return requireEnv('SUPABASE_SERVICE_ROLE_KEY');
  },
  get rateLimitWindowMs() {
    return Number(process.env.RATE_LIMIT_WINDOW_MS) || 900000;
  },
  get rateLimitMax() {
    return Number(process.env.RATE_LIMIT_MAX) || 100;
  },
  get port() {
    return Number(process.env.PORT) || 3000;
  },
};

module.exports = { env, requireEnv };
