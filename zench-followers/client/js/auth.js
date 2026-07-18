// =========================================
// Zench Followers - auth.js
// =========================================

// -------------------------------
// Show / Hide Password
// -------------------------------

document.querySelectorAll(".toggle-password").forEach(icon => {

    icon.addEventListener("click", () => {

        const input = icon.previousElementSibling;

        if(input.type === "password"){

            input.type = "text";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

        }else{

            input.type = "password";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

        }

    });

});


// =========================================
// PASSWORD STRENGTH (REGISTER ONLY)
// =========================================

const password = document.getElementById("password");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength small");

if(password && strengthBar && strengthText){

    password.addEventListener("input", () => {

        let strength = 0;

        const value = password.value;

        if(value.length >= 8) strength++;

        if(/[A-Z]/.test(value)) strength++;

        if(/[0-9]/.test(value)) strength++;

        if(/[^A-Za-z0-9]/.test(value)) strength++;

        let width = "25%";
        let color = "#ef4444";
        let text = "Weak";

        if(strength === 2){

            width = "50%";
            color = "#f59e0b";
            text = "Medium";

        }

        if(strength === 3){

            width = "75%";
            color = "#3b82f6";
            text = "Good";

        }

        if(strength === 4){

            width = "100%";
            color = "#00C896";
            text = "Strong";

        }

        strengthBar.innerHTML = `
        <div style="
            width:${width};
            height:100%;
            background:${color};
            border-radius:20px;
            transition:.4s;">
        </div>`;

        strengthText.innerHTML =
        `Password Strength: <b>${text}</b>`;

    });

}



// =========================================
// REGISTER
// =========================================

const registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(e){

        e.preventDefault();

        const fullname =
        document.getElementById("fullname").value.trim();

        const username =
        document.getElementById("username").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const phone =
        document.getElementById("phone").value.trim();

        const country =
        document.getElementById("country").value;

        const password =
        document.getElementById("password").value;

        const confirmPassword =
        document.getElementById("confirmPassword").value;

        if(
            fullname==="" ||
            username==="" ||
            email==="" ||
            phone==="" ||
            country===""){

            alert("Please complete all fields.");

            return;

        }

        if(password.length < 8){

            alert("Password must contain at least 8 characters.");

            return;

        }

        if(password !== confirmPassword){

            alert("Passwords do not match.");

            return;

        }

        const button =
        document.querySelector(".register-btn");

        button.disabled = true;

        button.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Creating Account...
        `;

        setTimeout(()=>{

            alert("Registration Successful!");

            window.location.href="login.html";

        },2000);

    });

}



// =========================================
// LOGIN
// =========================================

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const email =
        document.getElementById("email").value.trim();

        const password =
        document.getElementById("password").value;

        if(email==="" || password===""){

            alert("Enter your email and password.");

            return;

        }

        const button =
        document.querySelector(".register-btn");

        button.disabled = true;

        button.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Logging In...
        `;

        setTimeout(()=>{

            alert("Welcome Back!");

            window.location.href="dashboard.html";

        },1800);

    });

}



// =========================================
// GOOGLE BUTTON
// =========================================

document.querySelectorAll(".google-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        alert("Google Login will be connected later.");

    });

});