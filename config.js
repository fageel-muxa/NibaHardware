// Supabase connection for the NIBA store.
// The URL and the publishable (anon) key are meant to be public: the database rules
// in supabase/setup.sql decide what visitors and the admin can do.
// Never put the service_role / secret key here.
window.NIBA_SUPABASE = {
  url: '',   // e.g. https://abcdefghijklmnop.supabase.co
  key: ''    // Project Settings → API Keys → publishable key (sb_publishable_…) or anon key
};
