
// iCoded Academy JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to iCoded Academy!");

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you! Your message has been submitted successfully.");

            contactForm.reset();
        });
    }

});
