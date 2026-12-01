// Where the support page's contact form sends messages: the `contact` Edge Function of the hosted
// Supabase project (supabase/functions/contact). Fill both values once the project exists; see README.md.
// The anon key is public by design (it is also in the app); the function needs no other key.
window.HEYSIMMER_CONTACT = {
  url: "https://mxrgzcguqisyfbwrewqu.supabase.co/functions/v1/contact", // e.g. "https://<project-ref>.supabase.co/functions/v1/contact"
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14cmd6Y2d1cWlzeWZid3Jld3F1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5MTQ4NzUsImV4cCI6MjExMTQ5MDg3NX0.z9wIVEG6FDoTWci_lT2Hf-e7mmd7rbLZWAcFJE3pktY", // Project Settings → API → anon public key
};
