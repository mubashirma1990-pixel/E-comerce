
const CART_KEY = "shopease_cart";

const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}

// Display all products
function renderCart() {

    const cart = getCart();

    cartItems.innerHTML = "";

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("itemCount").textContent =
        totalItems + (totalItems === 1 ? " Item" : " Items");

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        cartItems.style.display = "none";
    } else {
        emptyCart.style.display = "none";
        cartItems.style.display = "block";
    }

    let subtotal = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const product = document.createElement("div");
        product.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price);

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        decrease.addEventListener("click", () => changeQuantity(item.id, -1));

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        increase.addEventListener("click", () => changeQuantity(item.id, 1));

        quantityControl.append(decrease, quantity, increase);

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => removeItem(item.id));

        info.append(name, price, quantityControl, remove);

        const total = document.createElement("div");
        total.className = "item-price";
        total.textContent = formatPrice(itemTotal);

        product.append(image, info, total);

        cartItems.appendChild(product);
    });

    // Delivery is free for orders of Rs. 5,000 or more
    const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 200;

    document.getElementById("subtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("delivery").textContent =
        formatPrice(delivery);

    document.getElementById("grandTotal").textContent =
        formatPrice(subtotal + delivery);

    document.getElementById("checkoutBtn").disabled =
        cart.length === 0;
}

// Change product quantity
function changeQuantity(id, amount) {

    let cart = getCart();

    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    saveCart(cart);
    renderCart();
}

// Remove individual product
function removeItem(id) {

    let cart = getCart();

    cart = cart.filter(item => item.id !== id);

    saveCart(cart);
    renderCart();
}

// Clear entire cart
document.getElementById("clearCart").addEventListener("click", () => {

    if (confirm("Are you sure you want to clear your cart?")) {
        saveCart([]);
        renderCart();
    }

});

// Checkout demonstration
document.getElementById("checkoutBtn").addEventListener("click", () => {

    const cart = getCart();

    if (cart.length === 0) return;

    alert("Your cart is ready! Checkout and payment functionality needs to be connected.");

});

// Load cart on page opening
renderCart();
