
// ==========================================
// SHOPEASE - ADVANCED E-COMMERCE JAVASCRIPT
// ==========================================

const CART_KEY = "shopease_cart";


// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });
    });

}


// ==========================================
// 2. CART DATA MANAGEMENT
// ==========================================

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}


// ==========================================
// 3. CART COUNTER
// ==========================================

function updateCartCount() {

    const cart = getCart();

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }
}


// ==========================================
// 4. OPEN AND CLOSE SIDE CART
// ==========================================

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

function openCart() {

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.classList.add("cart-open");

    renderCart();
}

function closeCartDrawer() {

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.classList.remove("cart-open");
}

cartBtn.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartDrawer);

cartOverlay.addEventListener("click", closeCartDrawer);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeCartDrawer();
    }

});


// ==========================================
// 5. ADD PRODUCTS TO CART
// ==========================================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        const card = this.closest(".product-card");

        const name = card.querySelector("h3").textContent.trim();

        const category = card.dataset.category;

        const image = card.querySelector("img").src;

        const priceText = card.querySelector(
            ".product-bottom span"
        ).textContent;

        const price = Number(
            priceText.replace(/[^\d.]/g, "")
        );

        if (!Number.isFinite(price) || price <= 0) {
            alert("Invalid product price.");
            return;
        }

        let cart = getCart();

        const existing = cart.find(item => item.id === name);

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({
                id: name,
                name: name,
                category: category,
                image: image,
                price: price,
                quantity: 1
            });

        }

        saveCart(cart);

        this.textContent = "✓";

        setTimeout(() => {
            this.textContent = "+";
        }, 700);

    });

});


// ==========================================
// 6. DISPLAY CART PRODUCTS
// ==========================================

function renderCart() {

    const cart = getCart();

    const drawerProducts = document.getElementById("drawerProducts");

    const drawerItemCount = document.getElementById("drawerItemCount");

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    drawerItemCount.textContent =
        `${totalItems} ${totalItems === 1 ? "item" : "items"} in your cart`;

    if (cart.length === 0) {

        drawerProducts.innerHTML = `
            <div class="cart-empty">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your cart is empty!</h3>
                <p>Discover amazing products and add them to your cart.</p>
                <button id="continueShopping" class="continue-btn">
                    Start Shopping
                </button>
            </div>
        `;

        document.getElementById("continueShopping")
            .addEventListener("click", closeCartDrawer);

    } else {

        drawerProducts.innerHTML = cart.map((item, index) => `

            <div class="drawer-product">

                <img src="${escapeHTML(item.image)}"
                     alt="${escapeHTML(item.name)}">

                <div class="drawer-product-info">

                    <h3>${escapeHTML(item.name)}</h3>

                    <p class="drawer-price">
                        ${formatPrice(item.price)}
                    </p>

                    <div class="drawer-controls">

                        <button data-action="decrease"
                                data-index="${index}">−</button>

                        <span>${item.quantity}</span>

                        <button data-action="increase"
                                data-index="${index}">+</button>

                        <button class="remove-product"
                                data-action="remove"
                                data-index="${index}">
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        `).join("");

    }

    // Calculate subtotal
    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    // Free delivery above Rs. 5,000
    const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 200;

    const grandTotal = subtotal + delivery;

    document.getElementById("drawerSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("drawerDelivery").textContent =
        delivery === 0 && subtotal > 0 ? "FREE" : formatPrice(delivery);

    document.getElementById("drawerTotal").textContent =
        formatPrice(grandTotal);

    // Delivery progress
    const progress = Math.min((subtotal / 5000) * 100, 100);

    document.getElementById("deliveryProgress").style.width =
        progress + "%";

    document.getElementById("deliveryMessage").textContent =
        subtotal >= 5000
        ? "Congratulations! You have FREE delivery!"
        : `Add ${formatPrice(5000 - subtotal)} more for FREE delivery!`;

    document.getElementById("drawerCheckout").disabled =
        cart.length === 0;

}


// Escape product text before placing it in HTML
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


// ==========================================
// 7. CART QUANTITY AND REMOVE CONTROLS
// ==========================================

document.getElementById("drawerProducts")
    .addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const index = Number(button.dataset.index);

        const action = button.dataset.action;

        let cart = getCart();

        if (!Number.isInteger(index) || !cart[index]) return;

        if (action === "increase") {

            cart[index].quantity++;

        }

        else if (action === "decrease") {

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

        }

        else if (action === "remove") {

            cart.splice(index, 1);

        }

        saveCart(cart);

    });


// ==========================================
// 8. CLEAR ENTIRE CART
// ==========================================

document.getElementById("clearCartBtn")
    .addEventListener("click", function() {

        const cart = getCart();

        if (cart.length === 0) return;

        if (confirm("Are you sure you want to remove all products?")) {

            saveCart([]);

        }

    });


// ==========================================
// 9. CHECKOUT BUTTON
// ==========================================

document.getElementById("drawerCheckout")
    .addEventListener("click", function() {

        const cart = getCart();

        if (cart.length === 0) return;

        alert(
            "Your cart is ready!\n\n" +
            "Next step: Connect your checkout page and payment system."
        );

    });


// ==========================================
// 10. PRODUCT FILTER
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");

const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.filter;

        products.forEach(product => {

            product.style.display =
                category === "all" ||
                product.dataset.category === category
                ? "block" : "none";

        });

        updateNoResults();

    });

});


// ==========================================
// 11. PRODUCT SEARCH
// ==========================================

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

function searchProducts() {

    const value = searchInput.value.toLowerCase().trim();

    filterButtons.forEach(btn => {
        btn.classList.remove("active");
    });

    products.forEach(product => {

        const name = product.querySelector("h3")
            .textContent.toLowerCase();

        const category = product.dataset.category.toLowerCase();

        product.style.display =
            name.includes(value) || category.includes(value)
            ? "block" : "none";

    });

    updateNoResults();

}

if (searchInput && searchBtn) {

    searchBtn.addEventListener("click", searchProducts);

    searchInput.addEventListener("input", searchProducts);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchProducts();
        }

    });

}


// ==========================================
// 12. NO RESULTS MESSAGE
// ==========================================

function updateNoResults() {

    const visibleProducts = Array.from(products).filter(
        product => product.style.display !== "none"
    );

    const noResults = document.getElementById("noResults");

    if (noResults) {

        noResults.style.display =
            visibleProducts.length === 0 ? "block" : "none";

    }

}


// ==========================================
// 13. NEWSLETTER
// ==========================================

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("newsletterMessage").textContent =
            "Thank you for subscribing!";

        newsletterForm.reset();

    });

}


// ==========================================
// 14. INITIALIZE WEBSITE
// ==========================================

updateCartCount();
renderCart();
