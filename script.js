const password = document.getElementById("password");
const confirmInput = document.getElementById("confirm");
const emailRule = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Adresse e-mail invalide.";

// Une règle par champ : renvoie le message d'erreur, ou "" si tout va bien
const rules = {
  name: v => v.trim() ? "" : "Le nom est obligatoire.",
  email: emailRule,
  password: v => v.length >= 8 ? "" : "8 caractères minimum.",
  confirm: v => v && v === password.value ? "" : "Les mots de passe ne correspondent pas.",
  loginEmail: emailRule,
  loginPassword: v => v ? "" : "Le mot de passe est obligatoire."
};

function validate(input) {
  const group = input.closest(".input-group");
  const message = rules[input.id](input.value);
  document.getElementById(input.id + "Error").textContent = message;
  group.classList.toggle("invalid", !!message);
  group.classList.toggle("valid", !message);
  input.setAttribute("aria-invalid", !!message);
  return !message;
}

document.querySelectorAll("form").forEach(form => {
  const success = form.querySelector(".success");
  const inputs = [...form.querySelectorAll("input")].filter(i => rules[i.id]);

  inputs.forEach(input => {
    input.addEventListener("blur", () => input.value && validate(input));
    input.addEventListener("input", () => {
      success.textContent = "";
      if (input.closest(".valid, .invalid")) validate(input);
      if (input === password && confirmInput.value) validate(confirmInput);
    });
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const ok = inputs.map(validate).every(Boolean);
    success.textContent = !ok ? "" : form.id === "signupForm"
      ? "✓ Inscription réussie !"
      : "✓ Saisie valide (serveur à connecter).";
    if (!ok) form.querySelector(".invalid input").focus();
  });
});

// Afficher ou masquer les mots de passe
document.querySelectorAll(".toggle").forEach(button => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.setAttribute("aria-pressed", show);
  });
});

// Passer de l'inscription à la connexion
function showView() {
  document.getElementById("signupView").hidden = location.hash !== "#inscription";
  document.getElementById("loginView").hidden = location.hash !== "#connexion";
}
window.addEventListener("hashchange", showView);
showView();
