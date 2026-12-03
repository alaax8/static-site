const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const confirmationArea = document.getElementById("confirmation-area");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", function (event) {
  console.log("Submit event object:", event);
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  confirmationArea.classList.remove("visible");
  confirmationArea.textContent = "";

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  let isValid = true;

  if (nameValue === "") {
    nameError.textContent = "Name is required. Please enter your full name.";
    isValid = false;
  }

  if (emailValue === "") {
    emailError.textContent = "Email is required. Please enter your email address.";
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    emailError.textContent = "Please enter a valid email address (e.g. name@example.com).";
    isValid = false;
  }

  if (!isValid) {
    if (nameValue === "") {
      nameInput.focus();
    } else {
      emailInput.focus();
    }
    return;
  }

  confirmationArea.textContent = `Thank you, ${nameValue}! Your submission with (${emailValue}) has been received.`;
  confirmationArea.classList.add("visible");

  form.reset();
  nameInput.focus();
});