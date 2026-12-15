/* ============================================================
   hero.js — Typed.js animation for the hero section
   ============================================================ */

(function () {
    "use strict";

    // Typed.js is loaded via CDN in index.html
    // Strings reflect Arbindra's actual professional identity
    if (typeof Typed !== "undefined") {
        new Typed(".typed-text", {
            strings: [
                "AI &amp; ML Enthusiast",
                "AWS Certified Engineer",
                "Python Developer",
                "Cloud Computing",
                "Software Developer"
            ],
            typeSpeed:  65,
            backSpeed:  40,
            backDelay:  1800,
            startDelay: 400,
            loop:       true,
            smartBackspace: true
        });
    }
})();
