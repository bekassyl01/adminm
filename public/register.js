//register.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("register-form");
  const message = document.getElementById("message");
  if (!form || !message) return;
  const backButton = document.createElement("button");
  backButton.textContent = "Back to Home";
  backButton.style.display = "none";
  backButton.style.marginTop = "15px";
  backButton.style.padding = "10px 20px";
  backButton.style.border = "none";
  backButton.style.borderRadius = "6px";
  backButton.style.backgroundColor = "#2196F3";
  backButton.style.color = "white";
  backButton.style.cursor = "pointer";
  backButton.style.fontSize = "16px";
  message.insertAdjacentElement("afterend", backButton);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match. Please try again.";
      message.style.color = "#f44336"; 
      message.style.opacity = 0;
      message.style.transition = "opacity 0.6s ease";
      setTimeout(() => (message.style.opacity = 1), 10);
      return;
    }

    message.textContent = "Registration form submitted successfully!";
    message.style.color = "#4CAF50";
    message.style.opacity = 0;
    message.style.transition = "opacity 0.6s ease";
    setTimeout(() => (message.style.opacity = 1), 10);

    const inputs = form.querySelectorAll("input");
    inputs.forEach((input) => (input.disabled = true));

    backButton.style.display = "inline-block";
    backButton.style.opacity = 0;
    backButton.style.transition = "opacity 0.8s ease";
    setTimeout(() => (backButton.style.opacity = 1), 100);

    backButton.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  });
});

