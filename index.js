// Button click example
document.getElementById("btn").addEventListener("click", function() {
  document.getElementById("message").innerHTML = "Hello! You clicked the button.";
});

// Dark Mode Toggle
document.getElementById("darkModeBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// Form Validation
document.getElementById("demoForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formMessage").innerHTML = 
    `✅ Thank you, ${document.getElementById("name").value}! Your form has been submitted.`;
  this.reset();
});
