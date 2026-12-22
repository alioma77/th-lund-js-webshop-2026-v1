# My Product Store

## Description

This project is a simple online webshop built using HTML, CSS and JavaScript. The webshop fetches products from the DummyJSON API and allows users to search, filter and sort products, as well as add products to a shopping cart.

The project was created as part of a course at Teknikhögskolan in Lund, 2026.

## Features

- Fetches products dynamically from the DummyJSON API.
- Displays product images, names, categories and prices.
- Allows users to search for products by name.
- Filters products by category.
- Sorts products by:
  - Lowest price first.
  - Highest price first.
  - Name A–Z.
  - Name Z–A.
- Displays additional product information when a product is clicked.
- Allows users to add products to the shopping cart.
- Increases the quantity when the same product is added more than once.
- Displays the total number of items and the total price in the cart.
- Saves the shopping cart in localStorage so that its contents remain after reloading the page.
- Allows users to remove products or decrease their quantity.
- Includes a checkout page showing products, shipping costs and the final total.
- Displays a confirmation message when a test order is completed.
- Handles errors when fetching products from the API.

## Technologies Used

The project uses:

- **HTML** – structure and content of the website.
- **CSS** – styling and layout.
- **JavaScript** – functionality, search, filtering, sorting and shopping cart.
- **DummyJSON API** – provides product information.
- **localStorage** – saves the shopping cart in the browser.

## Project Structure

```text
product-store/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## API

Products are fetched from the following API:

https://dummyjson.com/products

JavaScript uses `fetch()` to retrieve the products. The asynchronous request is handled using `async/await`.

The API response is checked using `response.ok`, and errors are handled using `try/catch`.

## How to Run the Project

1. Download or clone the project from GitHub.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser, for example using Live Server.
4. The webshop automatically fetches the products from the API.

An internet connection is required to retrieve products from DummyJSON.

## Test Checkout

The checkout functionality is for demonstration purposes only. The webshop does not process real payments and is not connected to any payment service.

When a user completes an order, a confirmation message is displayed and the shopping cart is emptied.