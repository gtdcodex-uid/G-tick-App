const form = document.querySelector('#login-form');
const message = document.querySelector('#form-message');
const googleBtn = document.querySelector('#google-btn');
const toggleBtn = document.querySelector('#toggle-password');


const fields = {
  email: {
    input: document.querySelector('#email'),
    error: document.querySelector('#email-error'),
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email, like name@mail.com."),
  },
  password: {
    input: document.querySelector('#password'),
    error: document.querySelector('#password-error'),
    check: (v) => (v.length > 0 ? "" : "Enter your password."),
  },
};

function validateField(key) {
  const { input, error, check } = fields[key];
  const value = key === "password" ? input.value : input.value.trim();
  const problem = check(value);

  error.textContent = problem;
  input.classList.toggle("invalid", problem !== "");
  return problem === "";
}

Object.keys(fields).forEach((key) => {
  const { input } = fields[key];
  input.addEventListener("blur", () => validateField(key));
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) validateField(key);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  message.textContent = "";

  const results = Object.keys(fields).map(validateField);
  if (results.includes(false)) {
    const firstBad = Object.values(fields).find((f) => f.input.classList.contains("invalid"));
    firstBad.input.focus();
    return;
  }


  const typedEmail = fields.email.input.value.trim().toLowerCase();
  const saved = JSON.parse(localStorage.getItem("user"));

  if (saved && saved.email === typedEmail) {
    window.location.href = "todo-app.html";
  } else {
    message.textContent = "No account found with that email. Sign up first.";
  }
});

toggleBtn.addEventListener("click", () => {
  const input = fields.password.input;
  const showing = input.type === "text";
  input.type = showing ? "password" : "text";
  toggleBtn.textContent = showing ? "Show" : "Hide";
});

googleBtn.addEventListener("click", () => {
  message.textContent = "Google login isn't available yet. Use your email for now.";
});