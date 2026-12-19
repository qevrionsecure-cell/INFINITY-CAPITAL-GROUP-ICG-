// ICG - Espace membre (lecture uniquement à ce stade)
(async () => {
  const msg = document.getElementById("msg");
  const { data: sessionData } = await icg.auth.getSession();
  const session = sessionData && sessionData.session;
  if (!session) {
    window.location.replace("connexion.html");
    return;
  }

  const { data: member, error: memberError } = await icg.from("members")
    .select("member_code, referral_code, full_name, status")
    .eq("id", session.user.id)
    .single();
  if (memberError || !member) {
    showMessage(msg, "Profil membre introuvable. Contactez le support.", "error");
    return;
  }

  document.getElementById("member-name").textContent = member.full_name;
  document.getElementById("member-code").textContent = member.member_code;
  document.getElementById("referral-code").textContent = member.referral_code;
  const link = ICG_CONFIG.SITE_URL + "/inscription.html?ref=" + member.referral_code;
  document.getElementById("referral-link").textContent = link;

  const { data: wallet, error: walletError } = await icg.from("wallets")
    .select("available, invested, held")
    .eq("member_id", session.user.id)
    .single();
  if (!walletError && wallet) {
    document.getElementById("balance-available").textContent = formatCDF(wallet.available);
    document.getElementById("balance-invested").textContent = formatCDF(wallet.invested);
    document.getElementById("balance-held").textContent = formatCDF(wallet.held);
  }
})();

document.getElementById("logout").addEventListener("click", async () => {
  await icg.auth.signOut();
  window.location.replace("connexion.html");
});
