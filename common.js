// ICG - Utilitaires communs
// Prérequis : config.js chargé, puis supabase-js (CDN figé en 2.45.4).
const icg = window.supabase.createClient( https://wxkglfpyvjemwssvlmsa.supabase.co, eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4a2dsZnB5dmplbXdzc3ZsbXNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2ODg5MTAsImV4cCI6MjExMzI2NDkxMH0.2K_RETPVM91a79Dp2SvI1LmaA66IEsHoOH25UoD9DXY",);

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
