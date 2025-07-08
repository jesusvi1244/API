const carousel = document.querySelector('.animate-carousel');
carousel.addEventListener('mouseenter', () => {
    carousel.style.animationPlayState = 'paused';
});
carousel.addEventListener('mouseleave', () => {
    carousel.style.animationPlayState = 'running';
});

document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (toggle && mobileMenu) {
        toggle.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
});
