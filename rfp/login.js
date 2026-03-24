document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get the entered username and password
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Retrieve the user data from localStorage
    const user = JSON.parse(localStorage.getItem(username));

    // Validate credentials
    if (user && user.password === password) {
        // Save the logged-in user to sessionStorage
        sessionStorage.setItem('loggedInUser', username);
        alert("Login successful!");
        window.location.href = "food.html";  // Redirect to the food page
    } else {
        alert("Invalid username or password!");
    }
});