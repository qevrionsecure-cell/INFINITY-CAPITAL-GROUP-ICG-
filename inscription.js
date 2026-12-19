// ICG - Page d'inscription (passe par la Edge Function register-member)
const params = new URLSearchParams(window.location.search);
const refFromLink = params.get("ref");
if (refFromLink) {
  document.getElementById("referral").value = refFromLink.trim().toUpperCase();
}

document.getElementById("form-inscription").addEventListener("submit", async (event) => {
  event.preventDefault();
  const msg = document.getElementById("msg");
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("password-confirm").value;

  if (password !== confirm) {
    showMessage(msg, "Les mots de passe ne correspondent pas.", "error");
    return;
  }

  const body = {
    full_name: document.getElementById("full-name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: password,
    referral_code: document.getElementById("referral").value.trim()
  };

  const submit = event.submitter;
  submit.disabled = true;
  try {
    const response = await fetch(ICG_CONFIG.SUPABASE_URL + "/functions/v1/register-member", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": ICG_CONFIG.SUPABASE_ANON_KEY,
        "Authorization": "Bearer " + ICG_CONFIG.SUPABASE_ANON_KEY
      },
      body: JSON.stringify(body)
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok) {
      showMessage(msg, data.message || "Compte créé. Confirmez votre e-mail.", "success");
      document.getElementById("form-inscription").reset();
    } else {
      showMessage(msg, data.error || "Inscription impossible.", "error");
      submit.disabled = false;
    }
  } catch (err) {
    showMessage(msg, "Connexion au serveur impossible. Réessayez plus tard.", "error");
    submit.disabled = false;
  }
});
