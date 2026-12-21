const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortProducts");

let allProducts = [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

let cart = [];



function displayProducts(products) {
    const productHTML = products.map(product => {
        return `
            <div class="product-card">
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




async function getProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error("Kunde inte hämta produkterna");
        }

        const data = await response.json();

        allProducts = data.products;

        displayProducts(allProducts);

    } catch (error) {
        console.log("Något gick fel:", error);
    }
}



searchInput.addEventListener("input", updateProducts);

sortSelect.addEventListener("change", updateProducts);

getProducts();


function addToCart(productId) {
    const product = allProducts.find(item => item.id === productId);

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
} 


function removeFromCart(productId) {
    const product = cart.find(item => item.id === productId);

    if (product.quantity > 1) {
        product.quantity--;
    } else {
        const updatedCart = cart.filter(item => item.id !== productId);

        cart.length = 0;
        cart.push(...updatedCart);
    }

    displayCart();
}



function displayCart() {
    const cartHTML = cart.map(product => {
        return `
            <div class="cart-item">
                <h3>${product.title}</h3>
                <p>Pris: ${product.price} kr</p>
                <p>Antal: ${product.quantity}</p>
                <p>Summa: ${product.price * product.quantity} kr</p>
                <button onclick="removeFromCart(${product.id})"> Ta bort </button>
            </div>
        `;
    });

    cartItems.innerHTML = cartHTML.join("");

  const totalItems = cart.reduce((sum, product) => {
    return sum + product.quantity;
}, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = total.toFixed(2);
    
}


function clearCart() {
    cart.length = 0;

    displayCart();
}