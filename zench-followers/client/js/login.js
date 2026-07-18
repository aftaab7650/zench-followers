const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    message.innerHTML = "Logging in...";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("http://localhost:5000/api/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                email,
                password

            })

        });

        const data = await response.json();

        if (data.success) {

            // Save JWT Token
            localStorage.setItem("token", data.token);

            // Save User Info
            localStorage.setItem("user", JSON.stringify(data.user));

            message.style.color = "green";
            message.innerHTML = "Login successful! Redirecting...";

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1500);

        } else {

            message.style.color = "red";
            message.innerHTML = data.message;

        }

    } catch (error) {

        console.error(error);

        message.style.color = "red";
        message.innerHTML = "Server connection failed.";

    }

});