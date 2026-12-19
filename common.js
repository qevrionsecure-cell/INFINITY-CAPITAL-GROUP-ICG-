// ICG - Utilitaires communs
// Prérequis : config.js chargé, puis supabase-js (CDN figé en 2.45.4).
const icg = window.supabase.createClient(ICG_CONFIG.SUPABASE_URL, ICG_CONFIG.SUPABASE_ANON_KEY);

// Affiche un message sans jamais injecter de HTML (textContent uniquement).
function showMessage(el, text, type) {
  el.textContent = text;
  el.className = "message " + (type || "info");
  el.hidden = false;
}

// Montants en CDF, deux décimales, format français.
function formatCDF(value) {
  const n = Number(value || 0);
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " CDF";
}
