// ===============================================
// Zench Followers - Premium Homepage JavaScript
// Version 2.0
// ===============================================

// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Sticky Navbar Shadow
    // ===============================

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
            header.style.background = "rgba(255,255,255,.98)";

        } else {

            header.style.boxShadow = "0 5px 20px rgba(0,0,0,.06)";
            header.style.background = "rgba(255,255,255,.95)";

        }

    });

    // ===============================
    // Smooth Scrolling
    // ===============================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    // ===============================
    // Animated Counter
    // ===============================

    const counters = document.querySelectorAll(".stat-box h2");

    counters.forEach(counter => {

        const originalText = counter.innerText;

        const number = parseInt(originalText.replace(/\D/g, ""));

        if (isNaN(number)) return;

        let count = 0;

        const increment = Math.max(1, Math.ceil(number / 100));

        function updateCounter() {

            if (count < number) {

                count += increment;

                if (count > number) count = number;

                counter.innerText = originalText.replace(number, count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = originalText;

            }

        }

        updateCounter();

    });

    // ===============================
    // Scroll Reveal Animation
    // ===============================

    const revealElements = document.querySelectorAll(

        ".why-card, .service-card, .step, .testimonial-card, .faq-item"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.15

    });

    revealElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "all .7s ease";

        observer.observe(el);

    });

    // ===============================
    // Active Navigation
    // ===============================

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage || (href === "index.html" && currentPage === "")) {

            link.style.color = "#2563eb";
            link.style.fontWeight = "700";

        }

    });

});

// ===============================================
// Back To Top Button
// ===============================================

const backToTop = document.createElement("button");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.className = "back-to-top";

document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "30px";
backToTop.style.right = "30px";
backToTop.style.width = "50px";
backToTop.style.height = "50px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.background = "#2563eb";
backToTop.style.color = "#fff";
backToTop.style.fontSize = "18px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.boxShadow = "0 10px 25px rgba(37,99,235,.3)";
backToTop.style.zIndex = "9999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================================
// Console Welcome
// ===============================================

console.log("🚀 Zench Followers Loaded Successfully");