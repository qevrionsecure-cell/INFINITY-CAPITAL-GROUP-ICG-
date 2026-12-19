// ICG - Page de connexion
document.getElementById("form-connexion").addEventListener("submit", async (event) => {
  event.preventDefault();
  const msg = document.getElementById("msg");
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const { error } = await icg.auth.signInWithPassword({ email, password });
  if (error) {
    const confirmed = error.message && error.message.toLowerCase().includes("not confirmed");
    showMessage(msg, confirmed
      ? "Confirmez d'abord votre adresse e-mail, puis reconnectez-vous."
      : "Identifiants incorrects.", "error");
    return;
  }
  window.location.href = "espace-membre.html";
});
