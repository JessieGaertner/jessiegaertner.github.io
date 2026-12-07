// Gentle one-time "pulse" on the cards. Skipped for visitors who prefer reduced motion.
document.addEventListener("DOMContentLoaded", function () {
    if (typeof anime === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    anime({
        targets: [".grid__item", ".list__item", ".focus-card"],
        scale: [
            { value: 1, duration: 600 },
            { value: 1.04, duration: 200 },
            { value: 1, duration: 600 },
        ],
        easing: "easeInOutSine",
        delay: anime.stagger(120),
        loop: false,
    });
});
