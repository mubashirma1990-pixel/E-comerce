
// ======================================
// SHOPEASE - CATEGORIES PAGE JAVASCRIPT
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

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


// CATEGORY SEARCH AND FILTER
const categoryCards = document.querySelectorAll(".category-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const categorySearch = document.getElementById("categorySearch");
const noResults = document.getElementById("noResults");

let selectedFilter = "all";

function filterCategories() {
    const searchText = categorySearch.value.toLowerCase().trim();
    let visibleCount = 0;

    categoryCards.forEach(card => {
        const category = card.dataset.category;
        const name = card.dataset.name.toLowerCase();

        const matchesFilter =
            selectedFilter === "all" || category === selectedFilter;

        const matchesSearch = name.includes(searchText);

        if (matchesFilter && matchesSearch) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}


// FILTER BUTTON EVENTS
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        selectedFilter = this.dataset.filter;

        filterCategories();
    });
});


// SEARCH EVENT
categorySearch.addEventListener("input", filterCategories);


// CART COUNT
let cartCount = Number(localStorage.getItem("shopEaseCartCount")) || 0;

const cartCountElement = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");

cartCountElement.textContent = cartCount;

cartBtn.addEventListener("click", function () {
    alert("You have " + cartCount + " item(s) in your cart.");
});


// CATEGORY PAGE READY
console.log("ShopEase Categories Page Loaded Successfully!");
