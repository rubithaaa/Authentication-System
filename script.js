function register() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (username === "" || email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    let user = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");
    window.location.href = "index.html";
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (user && email === user.email && password === user.password) {
        alert("Login Successful!");
        window.location.href = "home.html";
    } else {
        alert("Invalid Email or Password!");
    }
}

function logout() {
    alert("Logged Out Successfully!");
    window.location.href = "index.html";
}
