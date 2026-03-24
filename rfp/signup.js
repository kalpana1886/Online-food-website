document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get the entered username and password
    const username = document.getElementById("newUsername").value;
    const password = document.getElementById("newPassword").value;

    // Check if the username already exists in localStorage
    if (localStorage.getItem(username)) {
        alert("Username already exists. Please choose another one.");
    } else {
        // Store the new account in localStorage
        const user = { username, password };
        localStorage.setItem(username, JSON.stringify(user));
        alert("Account created successfully!");
        window.location.href = "login.html";  // Redirect to login page
    }
});