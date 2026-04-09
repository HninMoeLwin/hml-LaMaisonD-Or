// Toggle Menu
const hamburger = document.getElementById("hamburger"),
  mobileNav = document.getElementById("mobileNav"),
  menuOverlay = document.getElementById("menuOverlay");
function toggleMenu() {
  const open = mobileNav.classList.contains("open");
  mobileNav.classList.toggle("open");
  menuOverlay.classList.toggle("open");
  hamburger.classList.toggle("active");
  document.body.style.overflow = open ? "" : "hidden";
}
hamburger.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", toggleMenu);
mobileNav.querySelectorAll("a").forEach((l) =>
  l.addEventListener("click", () => {
    if (mobileNav.classList.contains("open")) toggleMenu();
  }),
);

// Navbar Scroll
window.addEventListener("scroll", () =>
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50),
);

// Scroll Reveal
const reveal = () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100)
      el.classList.add("active");
  });
};
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// Testimonial Slider
const slides = document.querySelectorAll(".testimonial-slide"),
  dots = document.querySelectorAll(".dot");
let current = 0,
  autoSlide;
const showSlide = (i) => {
  slides.forEach((s) => s.classList.remove("active"));
  dots.forEach((d) => d.classList.remove("active"));
  slides[i].classList.add("active");
  dots[i].classList.add("active");
  current = i;
};
const next = () => showSlide((current + 1) % slides.length);
const startAuto = () => (autoSlide = setInterval(next, 5000));
dots.forEach((d) =>
  d.addEventListener("click", () => {
    showSlide(+d.dataset.index);
    clearInterval(autoSlide);
    startAuto();
  }),
);
startAuto();

// Typewriter Effect
const tw = document.getElementById("typewriter"),
  text = tw.textContent;
tw.textContent = "";
let i = 0;
const type = () => {
  if (i < text.length) {
    tw.textContent += text.charAt(i++);
    setTimeout(type, 80);
  }
};
window.addEventListener("load", () => setTimeout(type, 500));
