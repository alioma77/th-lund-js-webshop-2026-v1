
// HÄMTA HTML-ELEMENT
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortProducts");
const categoryFilter = document.getElementById("categoryFilter");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

const productDetails = document.getElementById("productDetails");
const orderButton = document.getElementById("orderButton");
const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");
const cartSidebar = document.getElementById("cart");
const cartOverlay = document.getElementById("cartOverlay");

const main = document.querySelector("main");
const checkout = document.getElementById("checkout");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const shippingCost = document.getElementById("shippingCost");
const finalTotal = document.getElementById("finalTotal");

const placeOrderButton = document.getElementById("placeOrder");
const backToShopButton = document.getElementById("backToShop");
const checkoutMessage = document.getElementById("checkoutMessage");
const errorMessage = document.getElementById("errorMessage");

// ARRAYER
let allProducts = [];
let cart = [];


// VISA PRODUKTER
function displayProducts(products) {
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProduct(${product.id})">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.price} kr</p>

            <button onclick="event.stopPropagation(); addToCart(${product.id})">
                Lägg i varukorg
            </button>
        </div>
    `).join("");
}


// VISA KATEGORIER
function displayCategories() {
    const categories = [...new Set(allProducts.map(product => product.category))].sort();

    categoryFilter.innerHTML = `
        <option value="">Alla produkter</option>
        ${categories.map(category => `
            <option value="${category}">${category}</option>
        `).join("")}
    `;
}


// VISA PRODUKTINFORMATION
function showProduct(productId) {
    const product = allProducts.find(item => item.id === productId);

    if (!product) return;

    productDetails.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.thumbnail}" alt="${product.title}">
        <p>${product.description}</p>
        <p>Pris: ${product.price} kr</p>
        <button onclick="addToCart(${product.id})">
            Lägg i varukorg
        </button>
    `;
}


// SÖK, FILTRERA OCH SORTERA
function updateProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(searchText) &&
        (!selectedCategory || product.category === selectedCategory)
    );

    const sortOptions = {
        low: (a, b) => a.price - b.price,
        high: (a, b) => b.price - a.price,
        "title-asc": (a, b) => a.title.localeCompare(b.title, "sv"),
        "title-desc": (a, b) => b.title.localeCompare(a.title, "sv")
    };

    const sortFunction = sortOptions[sortSelect.value];

    if (sortFunction) {
        filteredProducts.sort(sortFunction);
    }

    displayProducts(filteredProducts);
}


// HÄMTA PRODUKTER FRÅN API
async function getProducts() {
    try {
        errorMessage.textContent = "";

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error("Kunde inte hämta produkterna");
        }

        const data = await response.json();

        allProducts = data.products;

        displayCategories();
        updateProducts();

    } catch (error) {
        console.error("API-FEL:", error);
        errorMessage.textContent = "Det gick inte att hämta produkterna. Försök igen senare.";
    }
}


// LÄGG TILL I VARUKORG
function addToCart(productId) {
    const product = allProducts.find(item => item.id === productId);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    displayCart();
    openCart();
}


// TA BORT FRÅN VARUKORG
function removeFromCart(productId) {
    const product = cart.find(item => item.id === productId);

    if (!product) return;

    if (product.quantity > 1) {
        product.quantity--;
    } else {
        cart = cart.filter(item => item.id !== productId);
    }

    saveCart();
    displayCart();
}


// VISA VARUKORG
function displayCart() {
    cartItems.innerHTML = cart.map(product => `
        <div class="cart-item">
            <h3>${product.title}</h3>
            <p>Kategori: ${product.category}</p>
            <p>Pris: ${product.price} kr</p>
            <p>Antal: ${product.quantity}</p>
            <p>Summa: ${(product.price * product.quantity).toFixed(2)} kr</p>

            <button onclick="removeFromCart(${product.id})">
                Ta bort
            </button>
        </div>
    `).join("");

    const total = cart.reduce((sum, product) =>
        sum + product.price * product.quantity, 0
    );

    const totalItems = cart.reduce((sum, product) =>
        sum + product.quantity, 0
    );

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = totalItems;
}


// TÖM VARUKORG
function clearCart() {
    cart = [];
    saveCart();
    displayCart();
}


// GENOMFÖR BESTÄLLNING
function placeOrder() {
    if (cart.length === 0) {
        checkoutMessage.textContent = "Din varukorg är tom!";
        return;
    }

    checkoutMessage.textContent = "Tack för ditt köp! Detta är en testbeställning.";

    cart = [];
    saveCart();
    displayCart();

    checkoutItems.innerHTML = "";
    checkoutTotal.textContent = "0.00";
    shippingCost.textContent = "0.00";
    finalTotal.textContent = "0.00";
}


// SPARA VARUKORG
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// HÄMTA SPARAD VARUKORG
function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("cart"));

        if (Array.isArray(savedCart)) {
            cart = savedCart;
        }
    } catch (error) {
        console.log("Kunde inte läsa sparad varukorg:", error);
        localStorage.removeItem("cart");
    }

    displayCart();
}


// ÖPPNA OCH STÄNG VARUKORG
function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("open");
}


// KASSASIDA
function showCheckout() {
    if (cart.length === 0) return;

    main.style.display = "none";
    checkout.style.display = "block";
    checkoutMessage.textContent = "";

    closeCart();

    checkoutItems.innerHTML = cart.map(product => `
        <div class="checkout-item">
            <img src="${product.thumbnail}" alt="${product.title}">

            <div>
                <h3>${product.title}</h3>
                <p>${product.quantity} st × ${product.price} kr</p>
            </div>
        </div>
    `).join("");

    const total = cart.reduce((sum, product) =>
        sum + product.price * product.quantity, 0
    );

    const shipping = 49;

    checkoutTotal.textContent = total.toFixed(2);
    shippingCost.textContent = shipping.toFixed(2);
    finalTotal.textContent = (total + shipping).toFixed(2);
}


// EVENT LISTENERS
searchInput.addEventListener("input", updateProducts);
sortSelect.addEventListener("change", updateProducts);
categoryFilter.addEventListener("change", updateProducts);

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

orderButton.addEventListener("click", showCheckout);
placeOrderButton.addEventListener("click", placeOrder);

backToShopButton.addEventListener("click", () => {
    checkout.style.display = "none";
    main.style.display = "block";
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
});


// STARTA PROGRAMMET
loadCart();
getProducts();
