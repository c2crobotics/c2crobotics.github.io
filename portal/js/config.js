/* Portal configuration.
   MODE 'mock'      → demo logins + mock data, nothing leaves the browser.
   MODE 'supabase'  → real auth via Supabase. Fill in URL + anon key below.

   The Supabase anon key is PUBLIC by design (Row Level Security in schema.sql
   does the access control). Never put the service-role key or the RobotEvents
   API token in any file under portal/. */
export const CONFIG = {
  MODE: 'mock',
  SUPABASE_URL: '',          // e.g. 'https://abcd1234.supabase.co'
  SUPABASE_ANON_KEY: '',     // Project settings → API → anon public
  SUPABASE_JS: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js',
  REGISTER_URL: '../register.html',
  CONTACT_EMAIL: 'info@c2crobotics.com',
  // Public base URL used to build tracked notebook links (…/portal/n.html?k=…).
  // Empty = this site's own address (wherever the portal is hosted).
  SITE_URL: '',
  // Supabase Edge Function that logs visits / link opens server-side (it sees the IP).
  // e.g. 'https://abcd1234.supabase.co/functions/v1/track'. Empty = not logging yet.
  TRACK_URL: '',
  // Supabase Edge Function for the AI notebook review (Claude). Empty = quick check only.
  GRADER_URL: '',
  // Supabase Edge Function that turns a shared Google Slides/Docs link into a PDF.
  IMPORT_URL: '',
  // Shown on every unpaid invoice. Replace with C2C's real payment instructions.
  PAYMENT_INSTRUCTIONS: '',
  // Shared with the public site so the language choice carries over.
  LANG_KEY: 'c2c-lang',
  // Pretend "today" for mock data. Set to null to use the real date.
  MOCK_TODAY: null,
};
