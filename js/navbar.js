/* ============================================================
   navbar.js — Sticky navbar, mobile menu toggle, active link
   ============================================================ */

(function () {
    "use strict";

    const navbar  = document.querySelector(".navbar");
    const menuBtn = document.querySelector(".menu-btn i");
    const menu    = document.querySelector(".navbar .menu");
    const menuLinks = document.querySelectorAll(".navbar .menu li a");

    // ---- Sticky navbar on scroll ----
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
        highlightActiveLink();
    });

    // ---- Mobile menu toggle ----
    document.querySelector(".menu-btn").addEventListener("click", () => {
        menu.classList.toggle("active");
        menuBtn.classList.toggle("active");
    });

    // ---- Close menu when a link is clicked ----
    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
            menuBtn.classList.remove("active");
        });
    });

    // ---- Highlight active nav link based on scroll position ----
    function highlightActiveLink() {
        const sections = document.querySelectorAll("section[id]");
        const scrollPos = window.scrollY + 100;

        sections.forEach((section) => {
            const top    = section.offsetTop;
            const height = section.offsetHeight;
            const id     = section.getAttribute("id");
            const link   = document.querySelector(`.navbar .menu li a[href="#${id}"]`);

            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    menuLinks.forEach((l) => l.classList.remove("active-link"));
                    link.classList.add("active-link");
                }
            }
        });
    }

    // Run once on load
    highlightActiveLink();
})();
