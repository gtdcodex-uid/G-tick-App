const form = document.querySelector('#signup-form');
const message = document.querySelector('#form-message');
const googleBtn = document.querySelector('#google-btn');
const toggleBtn = document.querySelector('#toggle-password');

const fields = {
  name: {
    input: document.querySelector('#name'),
    error: document.querySelector('#name-error'),
    check: (v) => (v.length >= 2 ? "" : "Enter your name (at least 2 letters)."),
  },
  email: {
    input: document.querySelector('#email'),
    error: document.querySelector('#email-error'),
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email, like name@mail.com."),
  },
  password: {
    input: document.querySelector('#password'),
    error: document.querySelector('#password-error'),
    check: (v) => (v.length >= 8 ? "" : "Use at least 8 characters."),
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

  const user = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim().toLowerCase(),
  };

  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "todo-app.html";
});


toggleBtn.addEventListener("click", () => {
  const input = fields.password.input;
  const showing = input.type === "text";
  input.type = showing ? "password" : "text";
  toggleBtn.textContent = showing ? "Show" : "Hide";
});


googleBtn.addEventListener("click", () => {
  message.textContent = "Google sign up isn't available yet. Use your email for now.";
});