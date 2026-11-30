document.getElementById("registrationForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();

  // Basic phone number validation (10 to 15 digits)
  const phonePattern = /^[0-9+\-\s()]{7,15}$/;
  if (!phonePattern.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  if (!subject) {
    alert("Please select a subject.");
    return;
  }

  // Log or send form data
  console.log({
    name,
    email,
    phone,
    subject,
    message,
  });

  alert("Registration submitted successfully!");
  this.reset();
});
