/* =========================
   SMOOTH SCROLL WITH OFFSET
========================= */

document.querySelectorAll("nav a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const headerOffset = 110; // height of fixed header
            const elementPosition = targetSection.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});


/* =========================
   HERO IMAGE SLIDER
========================= */

const hero = document.querySelector(".hero");

const images = [
    "images/bengaluru.jpg",
    "images/Hampi.jpg",
    "images/Mysore.webp",
    "images/jog-falls.jpg"
];

let currentIndex = 0;

function changeBackground() {
    if (!hero) return;

    hero.style.transition = "background-image 1s ease-in-out";
    hero.style.backgroundImage = `url('${images[currentIndex]}')`;

    currentIndex = (currentIndex + 1) % images.length;
}

// Initial load
changeBackground();

// Change every 4 seconds
setInterval(changeBackground, 4000);


/* =========================
   SCROLL FADE-IN ANIMATION
========================= */

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
});

/* =========================
   MOBILE HAMBURGER
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});