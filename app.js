const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortProducts");

let allProducts = [];

function displayProducts(products) {
    const productHTML = products.map(product => {
        return `
            <div class="product-card">
                <img src="${product.thumbnail}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>${product.price} kr</p>
            </div>
        `;
    });

    productsContainer.innerHTML = productHTML.join("");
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

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product => {
        return product.title.toLowerCase().includes(searchText);
    });

    displayProducts(filteredProducts);
});

getProducts();