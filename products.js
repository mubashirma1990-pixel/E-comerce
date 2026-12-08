
// ===================================
// SHOPEASE - PRODUCTS PAGE JAVASCRIPT
// ===================================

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


// PRODUCT FILTERING
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = Array.from(document.querySelectorAll(".product-card"));
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function updateProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    let visibleProducts = productCards.filter(card => {
        const category = card.dataset.category;
        const name = card.dataset.name.toLowerCase();

        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;

        const matchesSearch = name.includes(searchText);

        return matchesCategory && matchesSearch;
    });

    if (sortValue === "low") {
        visibleProducts.sort((a, b) =>
            Number(a.dataset.price) - Number(b.dataset.price)
        );
    } else if (sortValue === "high") {
        visibleProducts.sort((a, b) =>
            Number(b.dataset.price) - Number(a.dataset.price)
        );
    } else if (sortValue === "name") {
        visibleProducts.sort((a, b) =>
            a.dataset.name.localeCompare(b.dataset.name)
        );
    }

    productCards.forEach(card => {
        card.style.display = "none";
    });

    visibleProducts.forEach(card => {
        card.style.display = "block";
        productGrid.appendChild(card);
    });

    noResults.style.display =
        visibleProducts.length === 0 ? "block" : "none";
}

filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");
        selectedCategory = this.dataset.category;

        updateProducts();
    });
});

searchInput.addEventListener("input", updateProducts);
sortSelect.addEventListener("change", updateProducts);


// ADD TO CART
let cartCount = Number(localStorage.getItem("shopEaseCartCount")) || 0;

const cartCountElement = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const cartMessage = document.getElementById("cartMessage");

function updateCartCount() {
    cartCountElement.textContent = cartCount;
    localStorage.setItem("shopEaseCartCount", cartCount);
}

updateCartCount();

document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", function () {
        cartCount++;
        updateCartCount();

        const originalText = this.textContent;
        this.textContent = "Added ✓";

        cartMessage.classList.add("show");
        cartMessage.textContent = "Product added to cart!";

        setTimeout(() => {
            this.textContent = originalText;
            cartMessage.classList.remove("show");
        }, 1500);
    });
});


// CART BUTTON
cartBtn.addEventListener("click", function () {
    alert("You have " + cartCount + " item(s) in your cart.");
});
