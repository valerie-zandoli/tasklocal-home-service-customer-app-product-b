// Client-side config. SUPABASE_ANON_KEY is a PUBLIC key by design (Supabase
// docs: safe to expose in a browser, access is enforced by Row Level Security
// policies in backend/schema.sql) — it is safe to commit here once filled in.
// The SERVICE ROLE key must never appear in this file or anywhere in frontend/.
//
// Leave both blank to run in local demo mode against the sample data in
// frontend/data/ instead of a real Supabase project.
//
// 2026-12-08: the team's shared Supabase project (bikimbnqtvbqzprfgzfj) no
// longer answers, so both values are blank again and the live demo runs in
// local demo mode. To reconnect, put that project's URL and publishable key
// back here.
window.APP_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
};
