/* ============================================================
   main.js — Scroll-up button + shared utilities
   ============================================================ */

(function () {
    "use strict";

    const scrollUpBtn = document.querySelector(".scroll-up-btn");

    // ---- Show / hide scroll-up button ----
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            scrollUpBtn.classList.add("show");
        } else {
            scrollUpBtn.classList.remove("show");
        }
    });

    // ---- Smooth scroll to top ----
    scrollUpBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ---- Animate skill categories on scroll into view ----
    // Uses IntersectionObserver — no library needed
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    };

    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply fade-in to cards and category blocks
    document.querySelectorAll(
        ".focus-card, .skill-category, .project-card, .cert-card, .additional-cert-item"
    ).forEach((el) => {
        el.classList.add("fade-in");
        fadeInObserver.observe(el);
    });

})();
