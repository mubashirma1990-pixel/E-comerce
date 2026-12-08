
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });

});


// ANIMATED STATISTICS

const counters = document.querySelectorAll(".stat h2");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = Math.max(
                1,
                Math.ceil(target / 100)
            );

            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                counter.textContent =
                    current.toLocaleString() +
                    (target === 24 ? "/7" : "+");

            }, 20);

            observer.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    observer.observe(counter);
});


// FEATURE CARD SCROLL ANIMATION

const cards = document.querySelectorAll(".feature-card");

const cardObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            cardObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    cardObserver.observe(card);

});

// ADD VISIBLE CLASS STYLING

const style = document.createElement("style");

style.textContent = `
.feature-card.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
}
`;

document.head.appendChild(style);
