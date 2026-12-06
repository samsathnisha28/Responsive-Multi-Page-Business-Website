// ===================================
// TECHNOVA WEBSITE JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. AUTOMATIC COPYRIGHT YEAR

    const yearElements = document.querySelectorAll(".year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    // 2. MOBILE NAVIGATION MENU

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {

        const menuButton = document.createElement("button");

        menuButton.textContent = "☰";
        menuButton.className = "menu-toggle";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        navbar.insertBefore(menuButton, navLinks);

        menuButton.addEventListener("click", function () {

            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");

            menuButton.textContent = isOpen ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", String(isOpen));

        });

    }


    // 3. CONTACT FORM VALIDATION

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector("#name");
            const email = document.querySelector("#email");
            const message = document.querySelector("#message");

            if (name.value.trim().length < 2) {
                alert("Please enter your full name.");
                name.focus();
                return;
            }

            if (!email.validity.valid || email.value.trim() === "") {
                alert("Please enter a valid email address.");
                email.focus();
                return;
            }

            if (message.value.trim().length < 10) {
                alert("Please enter a message of at least 10 characters.");
                message.focus();
                return;
            }

            alert("Your form has passed validation!");

            contactForm.reset();

        });

    }


    // 4. FAQ ACCORDION

    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const answer = question.nextElementSibling;

            const isOpen =
                question.getAttribute("aria-expanded") === "true";

            question.setAttribute("aria-expanded", String(!isOpen));

            answer.hidden = isOpen;

            question.querySelector("span").textContent =
                isOpen ? "+" : "−";

        });

    });

});