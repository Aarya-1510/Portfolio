// Select the button
const themeButton = document.getElementById("themeToggle");

// Add click event
themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});

// Contact Form Validation

const contactForm = document.querySelector("#contact form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const emailValue = emailInput.value.trim();

    if (emailValue === "") {
        emailError.textContent = "Please enter your email.";
        emailError.style.color = "red";
    }
    else if (!emailInput.checkValidity()) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.color = "red";
    }
    else {
        emailError.textContent = "Email is valid!";
        emailError.style.color = "green";
    }

});

// Back to Top Button

const backToTopButton = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", function() {

    if (window.scrollY > 200) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

// Scroll to top when button is clicked
backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});