// script.js

// Initialize EmailJS with your Public Key
(function() {
  emailjs.init("YOUR_PUBLIC_KEY_HERE"); // replace with your EmailJS public key
})();

// Attach event listener to the form
window.onload = function() {
  const form = document.querySelector("form");

  form.addEventListener("submit", function(event) {
    event.preventDefault(); // prevent page reload

    // Collect form data
    const templateParams = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      title: document.getElementById("subject").value,
      message: document.getElementById("message").value
    };

    // Send email using EmailJS
    emailjs.send("YOUR_SERVICE_ID_HERE", "YOUR_TEMPLATE_ID_HERE", templateParams)
      .then(function(response) {
        alert("Email sent successfully!");
        console.log("SUCCESS!", response.status, response.text);
      }, function(error) {
        alert("Failed to send email. Check console for details.");
        console.error("FAILED...", error);
      });
  });
};
