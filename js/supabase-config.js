/* ══════════════════════════════════════════════
   SONDER — Supabase connection config
   ──────────────────────────────────────────────
   Paste YOUR project's values below. Find them in:
   Supabase Dashboard → Project Settings → API
     • "Project URL"            → SUPABASE_URL
     • "Project API keys" → anon, public → SUPABASE_ANON_KEY

   The anon key is SAFE to ship in frontend code — Row Level
   Security (see supabase/schema.sql) is what actually protects data.
   Leave these blank and the app keeps working offline (localStorage only).
   ══════════════════════════════════════════════ */

window.SONDER_SUPABASE = {
  SUPABASE_URL:      'https://nsmbctfxgcdhpjtvapgw.supabase.co',   // e.g. 'https://abcdxyz.supabase.co'
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5zbWJjdGZ4Z2NkaHBqdHZhcGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5MjI4ODYsImV4cCI6MjA5NzQ5ODg4Nn0.KnPY-FOQh4bsu7D3Scp1mLQCZ7mQ45UIveDJdQgQlEY',   // e.g. 'eyJhbGciOiJIUzI1NiIs...'
};
