// Button click alert
document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Hello Sneha! JavaScript is working 🚀");
});

// Form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // stop page refresh

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    alert("Form Submitted!\nName: " + name + "\nEmail: " + email);
});