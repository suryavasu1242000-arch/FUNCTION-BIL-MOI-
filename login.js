function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Hardcoded credentials
    const correctUsername = "admin";
    const correctPassword = "123";

    const errorElement = document.getElementById("error");

    if(username === "" || password === "") {
        errorElement.innerText = "Please enter both username and password";
        return;
    }

    if(username === correctUsername && password === correctPassword) {
        // Redirect to main billing page
        window.location.href = "index.html";
    } else {
        errorElement.innerText = "Invalid username or password";
    }
}
