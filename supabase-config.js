const SUPABASE_URL = 'https://uihligqoquemtszqmuhz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ndQn33KkmwpY_Qe9V7OVDA_z64ZMmFt';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    storage: window.sessionStorage,
    autoRefreshToken: true,
    detectSessionInUrl: false
  }
});
