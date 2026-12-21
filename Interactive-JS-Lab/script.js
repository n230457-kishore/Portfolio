const menu = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let cart = [];

const get = id => document.getElementById(id);
const money = amount => `₹${amount.toFixed(2)}`;

// Display food menu
get("foodMenu").innerHTML = menu.map(food => `
    <article class="food-card">
        <h3>${food.name}</h3>
        <p>${money(food.price)}</p>
        <button onclick="addToCart(${food.id})">
            Add to Cart
        </button>
    </article>
`).join("");

// Add food to cart
function addToCart(id) {
    const food = menu.find(item => item.id === id);
    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...food, quantity: 1 });
    }

    renderCart();
}

// Increase or decrease quantity
function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    renderCart();
}

// Remove food
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

// Calculate and display bill
function updateBill() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const discount = get("discount").checked
        ? subtotal * 0.10 : 0;

    const gst = (subtotal - discount) * 0.05;
    const total = subtotal - discount + gst;

    get("subtotal").textContent = money(subtotal);
    get("discountAmount").textContent = money(discount);
    get("gst").textContent = money(gst);
    get("finalBill").textContent = money(total);

    return total;
}

// Display cart items
function renderCart() {
    get("cartItems").innerHTML = cart.length
        ? cart.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${money(item.price)}</td>
                <td>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </td>
                <td>${money(item.price * item.quantity)}</td>
                <td>
                    <button class="remove"
                        onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </td>
            </tr>
        `).join("")
        : '<tr><td colspan="5">Cart is empty</td></tr>';

    updateBill();
    get("orderStatus").textContent = "";
}

// Apply discount
get("discount").onchange = updateBill;

// Place order without popup boxes
get("orderBtn").onclick = function () {
    const name = get("customerName").value.trim();

    if (cart.length === 0) {
        get("orderStatus").textContent = "Please add food to the cart.";
        return;
    }

    if (!name) {
        get("orderStatus").textContent = "Please enter your name.";
        return;
    }

    const total = updateBill();

    cart = [];
    get("discount").checked = false;
    get("customerName").value = "";

    renderCart();

    get("orderStatus").textContent =
        `Order placed successfully for ${name}. Total paid: ${money(total)}`;
};

renderCart();