console.log("JavaScript fungerar!");
// Hämta HTML-element
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortProducts");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const productDetails = document.getElementById("productDetails");

// Arrayer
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


// VISA PRODUKTINFORMATION
function showProduct(productId) {
    const product = allProducts.find(item => item.id === productId);

    if (!product) return;

    productDetails.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.thumbnail}" alt="${product.title}">
        <p>${product.description}</p>
        <p>Pris: ${product.price} kr</p>
    `;
}


// SÖK OCH SORTERA PRODUKTER
function updateProducts() {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product => {
        return product.title.toLowerCase().includes(searchText);
    });

    if (sortSelect.value === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}


// HÄMTA PRODUKTER FRÅN API
async function getProducts() {
    try {
        console.log("Försöker hämta produkter...");

        const response = await fetch("https://dummyjson.com/products");

        console.log("API-status:", response.status);

        if (!response.ok) {
            throw new Error("Kunde inte hämta produkterna");
        }

        const data = await response.json();

        console.log("Hämtade produkter:", data.products);

        allProducts = data.products;

        updateProducts();

    } catch (error) {
        console.log("Något gick fel:", error);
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
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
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
    const cartHTML = cart.map(product => `
        <div class="cart-item">
            <h3>${product.title}</h3>
            <p>Pris: ${product.price} kr</p>
            <p>Antal: ${product.quantity}</p>
            <p>Summa: ${(product.price * product.quantity).toFixed(2)} kr</p>

            <button onclick="removeFromCart(${product.id})">
                Ta bort
            </button>
        </div>
    `);

    cartItems.innerHTML = cartHTML.join("");

    // Räkna totalpris
    const total = cart.reduce((sum, product) => {
        return sum + (product.price * product.quantity);
    }, 0);

    // Räkna totalt antal exemplar
    const totalItems = cart.reduce((sum, product) => {
        return sum + product.quantity;
    }, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = total.toFixed(2);
}


// TÖM VARUKORG
function clearCart() {
    cart = [];

    saveCart();
    displayCart();
}


// SPARA VARUKORG
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// HÄMTA SPARAD VARUKORG
function loadCart() {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
        try {
            const savedProducts = JSON.parse(savedCart);

            if (Array.isArray(savedProducts)) {
                cart = savedProducts;
            }

        } catch (error) {
            console.log("Kunde inte läsa sparad varukorg:", error);
            localStorage.removeItem("cart");
        }
    }

    displayCart();
}


// LYSSNA PÅ SÖKNING OCH SORTERING
searchInput.addEventListener("input", updateProducts);
sortSelect.addEventListener("change", updateProducts);


// STARTA PROGRAMMET
loadCart();
getProducts();
