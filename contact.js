
// ======================================
// SHOPEASE - CONTACT PAGE JAVASCRIPT
// ======================================


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE MENU AFTER CLICKING A LINK

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value.trim();


        if (!name || !email || !phone || !subject || !message) {

            formMessage.textContent = "Please fill in all fields.";

            formMessage.style.color = "red";

            return;

        }


        formMessage.textContent =
            "Thank you, " + name +
            "! Your message has been prepared successfully.";

        formMessage.style.color = "green";


        console.log("Contact Form Data:", {
            name,
            email,
            phone,
            subject,
            message
        });


        contactForm.reset();

    });

}
