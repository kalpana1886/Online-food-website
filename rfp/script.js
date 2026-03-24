

// Retrieve cart from localStorage or initialize an empty cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to add items to the cart
function addToCart(itemName, itemPrice) {
    const itemIndex = cart.findIndex(item => item.name === itemName);

    if (itemIndex === -1) {
        cart.push({ name: itemName, price: itemPrice, quantity: 1 });
    } else {
        cart[itemIndex].quantity++;
    }

    localStorage.setItem('cart', JSON.stringify(cart)); // Save cart to localStorage
    alert(`${itemName} has been added to the cart! ₹ ${itemPrice}`);

}

// Function to update the cart display in the cart.html page
function updateCart() {
    const cartItemsElement = document.getElementById('cart-items');
    const totalAmountElement = document.getElementById('total-amount');
    
    if (!cartItemsElement) return; // Check if we're on the cart page

    cartItemsElement.innerHTML = '';
    let totalAmount = 0;
    cart.forEach(item => {
        const listItem = document.createElement('li');
        listItem.textContent = `${item.name} (x${item.quantity}) - ₹${(item.price * item.quantity)}`;


        const removeButton = document.createElement('button');
removeButton.innerHTML = '<i class="bi bi-trash" style="color: black; font-size: 20px;"></i>'; // Trash icon in black
removeButton.style.marginLeft = '10px'; // Move the button to the right
removeButton.onclick = () => removeFromCart(item.name);

listItem.appendChild(removeButton);



        cartItemsElement.appendChild(listItem);

        totalAmount += item.price * item.quantity;
    });

    totalAmountElement.textContent = totalAmount.toFixed(2);
}

// Function to remove items from the cart
function removeFromCart(itemName) {
    const itemIndex = cart.findIndex(item => item.name === itemName);

    if (itemIndex !== -1) {
        cart[itemIndex].quantity--;
        if (cart[itemIndex].quantity === 0) {
            cart.splice(itemIndex, 1);
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart)); // Update localStorage
    updateCart();
}

// Function to handle checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    alert(`Thank you for your order! Total: ₹${document.getElementById('total-amount').textContent}`);

    cart = []; // Clear the cart after checkout
    localStorage.setItem('cart', JSON.stringify(cart)); // Update localStorage
    updateCart();
}

// Smooth scrolling for navigation
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Contact form submission (prevent form submission in demo)
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
});

// Update the cart on page load (specifically for cart.html)
if (window.location.pathname.endsWith('cart.html')) {
    updateCart();
}
