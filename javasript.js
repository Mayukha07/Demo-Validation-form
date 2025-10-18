// --- Realtime Validation + Form Submit Check ---

// Get all input fields
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

// Add real-time listeners
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
passwordInput.addEventListener("input", validatePassword);
confirmInput.addEventListener("input", validateConfirmPassword);

// --- Validation Functions ---
function validateName() {
  const name = nameInput.value.trim();
  if (name.length < 5) {
    showError("nameError", "Name must be at least 5 characters.");
    markError(nameInput);
    return false;
  }
  clearError("nameError");
  markSuccess(nameInput);
  return true;
}

function validateEmail() {
  const email = emailInput.value.trim();
  if (!email.includes("@") || email.startsWith("@") || email.endsWith("@")) {
    showError("emailError", "Enter a valid email address.");
    markError(emailInput);
    return false;
  }
  clearError("emailError");
  markSuccess(emailInput);
  return true;
}

function validatePhone() {
  const phone = phoneInput.value.trim();
  if (phone.length !== 10 || phone === "1234567890") {
    showError("phoneError", "Enter a valid 10-digit number.");
    markError(phoneInput);
    return false;
  }
  clearError("phoneError");
  markSuccess(phoneInput);
  return true;
}

function validatePassword() {
  const password = passwordInput.value.trim();
  const name = nameInput.value.trim().toLowerCase();

  if (
    password.length < 8 ||
    password.toLowerCase() === "password" ||
    password.toLowerCase() === name
  ) {
    showError("passwordError", "Password is too weak.");
    markError(passwordInput);
    return false;
  }
  clearError("passwordError");
  markSuccess(passwordInput);
  return true;
}

function validateConfirmPassword() {
  const confirm = confirmInput.value.trim();
  const password = passwordInput.value.trim();

  if (confirm !== password || confirm === "") {
    showError("confirmError", "Passwords do not match.");
    markError(confirmInput);
    return false;
  }
  clearError("confirmError");
  markSuccess(confirmInput);
  return true;
}

// --- On Submit ---
function validateForm() {
  const isValid =
    validateName() &&
    validateEmail() &&
    validatePhone() &&
    validatePassword() &&
    validateConfirmPassword();

  if (isValid) {
    alert("✅ Form Submitted Successfully!");
    return true;
  } else {
    alert("⚠️ Please correct the errors before submitting.");
    return false;
  }
}

// --- Helper functions ---
function showError(id, message) {
  document.getElementById(id).innerText = message;
}

function clearError(id) {
  document.getElementById(id).innerText = "";
}

function markError(input) {
  input.classList.add("error");
  input.classList.remove("success");
}

function markSuccess(input) {
  input.classList.add("success");
  input.classList.remove("error");
}

// --- Show / Hide Password ---
const togglePassword = document.getElementById("togglePassword");
togglePassword.addEventListener("click", () => {
  const type =
    passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);

  // Toggle emoji
  togglePassword.textContent = type === "password" ? "👁" : "🙈";
});
