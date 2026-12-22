// JavaScript feature 1: show / hide today's pick using the DOM.
function showSpecial() {
    var special = document.getElementById("specialMessage");
    if (special.hidden) {
        special.hidden = false;
    } else {
        special.hidden = true;
    }
}

document.getElementById("specialBtn").addEventListener("click", showSpecial);

// JavaScript feature 2: check the contact form when it is submitted.
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var response = document.getElementById("formResponse");

    if (name === "" || email === "" || message === "") {
        response.style.color = "#ba3526";
        response.textContent = "Please fill out all the fields.";
    } else if (!email.includes("@") || !email.includes(".")) {
        response.style.color = "#ba3526";
        response.textContent = "Please enter a valid email address.";
    } else {
        response.style.color = "#397347";
        response.textContent = "Form validated! This student project does not send emails.";
        document.getElementById("contactForm").reset();
    }
});
