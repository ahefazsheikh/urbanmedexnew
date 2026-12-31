require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const ws = require("ws");

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY,
  {
    realtime: {
      transport: ws
    }
  }

);

console.log("✅ Supabase client initialized");

module.exports = { supabase };
