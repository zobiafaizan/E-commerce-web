
// Products Data

let products = [

    {
        id: 1,
        name: "Women's Dress",
        price: 2500,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
    },

    {
        id: 2,
        name: "Men's Shirt",
        price: 1800,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500"
    },

    {
        id: 3,
        name: "Stylish Handbag",
        price: 3200,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },

    {
        id: 4,
        name: "Sports Shoes",
        price: 4500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    {
        id: 5,
        name: "Summer Outfit",
        price: 2800,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500"
    },

    {
        id: 6,
        name: "Men's Jacket",
        price: 5200,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },

    {
        id: 7,
        name: "Ladies Bag",
        price: 3500,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },

    {
        id: 8,
        name: "Casual Sneakers",
        price: 4000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    }

];

// Display Products


 // Display Products with Image Button

let productList = document.getElementById("product-list");

products.forEach(function(product) {

    productList.innerHTML += `

        <div class="product-card">

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

                <button class="image-cart-btn"
                    onclick="addToCart(${product.id})">
                    🛒 Add to Cart
                </button>

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-price">
                    Rs. ${product.price}
                </p>

            </div>

        </div>

    `;

});

// Shopping Cart Array

let cart = [];

// Add Product To Cart

function addToCart(productId) {

    let product = products.find(function(item) {
        return item.id === productId;
    });

    let existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert("Product added to cart!");
}


// Update Cart

function updateCart() {

    let cartItems = document.getElementById("cart-items");

    let totalPrice = document.getElementById("total-price");

    let cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';

    }

    cart.forEach(function(item) {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>Rs. ${item.price}</p>

                <div class="quantity-buttons">

                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });

    totalPrice.innerText = total;

    cartCount.innerText = count;

}


// Change Quantity

function changeQuantity(productId, amount) {

    let product = cart.find(function(item) {
        return item.id === productId;
    });

    if (product) {

        product.quantity += amount;

        if (product.quantity <= 0) {

            removeFromCart(productId);

            return;

        }

    }

    updateCart();

}


// Remove Product

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    updateCart();

}


// Initial Cart Display

updateCart();


// Contact Form Functionality

let contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customer-name").value;

    let email = document.getElementById("customer-email").value;

    let subject = document.getElementById("customer-subject").value;

    let message = document.getElementById("customer-message").value;

    document.getElementById("form-status").innerText =
        "Thank you " + name + "! Your message has been received.";

    contactForm.reset();

});

// Checkout Functionality

let checkoutButton = document.querySelector(".checkout-btn");

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        let total = 0;

        cart.forEach(function(item) {

            total += item.price * item.quantity;

        });

        alert(
            "Order Summary\n" +
            "Total Products: " + cart.length +
            "\nTotal Amount: Rs. " + total +
            "\nThank you for shopping with LUXORA!"
        );

    }

});
