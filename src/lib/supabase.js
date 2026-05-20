const { createClient } = require('@supabase/supabase-js');
const { env } = require('../config/env');

let supabaseAdmin;

function getSupabaseAdmin() {
  if (!supabaseAdmin) {
    supabaseAdmin = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return supabaseAdmin;
}

function getSupabaseAnon() {
  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function getSupabaseForRequest(req) {
  if (req.accessToken) {
    return createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        headers: { Authorization: `Bearer ${req.accessToken}` },
      },
    });
  }
  return getSupabaseAnon();
}

module.exports = { getSupabaseAdmin, getSupabaseAnon, getSupabaseForRequest };
