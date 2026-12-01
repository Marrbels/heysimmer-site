// Where the support page's contact form sends messages: the `contact` Edge Function of the hosted
// Supabase project (supabase/functions/contact). Fill both values once the project exists; see README.md.
// The anon key is public by design (it is also in the app); the function needs no other key.
window.HEYSIMMER_CONTACT = {
  url: "", // e.g. "https://<project-ref>.supabase.co/functions/v1/contact"
  anonKey: "", // Project Settings → API → anon public key
};
