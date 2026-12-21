
// Hämta HTML-element
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortProducts");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

// Arrayer
let allProducts = [];
let cart = [];


// VISA PRODUKTER
function displayProducts(products) {
    const productHTML = products.map(product => {
        return `
           <div class="product-card" onclick="showProduct(${product.id})">
                <img src="${product.thumbnail}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>${product.price} kr</p>

                <button onclick="addToCart(${product.id})">
                    Lägg i varukorg
                </button>
            </div>
        `;
    });

    productsContainer.innerHTML = productHTML.join("");
}
function showProduct(productId) {
    const product = allProducts.find(item => item.id === productId);

    console.log(product);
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
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error("Kunde inte hämta produkterna");
        }

        const data = await response.json();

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
        const updatedCart = cart.filter(item => item.id !== productId);

        cart.length = 0;
        cart.push(...updatedCart);
    }

    saveCart();
    displayCart();
}


// VISA VARUKORG
function displayCart() {
    const cartHTML = cart.map(product => {
        return `
            <div class="cart-item">
                <h3>${product.title}</h3>
                <p>Pris: ${product.price} kr</p>
                <p>Antal: ${product.quantity}</p>
                <p>Summa: ${(product.price * product.quantity).toFixed(2)} kr</p>

                <button onclick="removeFromCart(${product.id})">
                    Ta bort
                </button>
            </div>
        `;
    });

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
    cart.length = 0;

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
                cart.push(...savedProducts);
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



