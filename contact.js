//  Configuration: Elements & Settings ကို Array နဲ့ စု
const elementIds = [
  "hamburger",
  "mobileNav",
  "menuOverlay",
  "navbar",
  "contactForm",
];
const elements = elementIds.reduce((acc, id) => {
  acc[id] = document.getElementById(id);
  return acc;
}, {});

const { hamburger, mobileNav, menuOverlay, navbar, contactForm } = elements;

//  Scroll Configurations Array
const scrollConfigs = [
  {
    id: "navbar",
    threshold: 50,
    class: "scrolled",
    action: (el, shouldAdd) => el.classList.toggle("scrolled", shouldAdd),
  },
];

//  Reveal Elements ကို Array အဖြစ် ပြောင်း
const revealElements = Array.from(document.querySelectorAll(".reveal"));
const navLinks = Array.from(mobileNav?.querySelectorAll("a") || []);

// 🔄 Menu Toggle Function (Array-based toggling)
function toggleMenu() {
  const isOpen = mobileNav?.classList.contains("open");

  // Toggle pairs ကို array နဲ့ define လုပ်
  const togglePairs = [
    { el: mobileNav, className: "open" },
    { el: menuOverlay, className: "open" },
    { el: hamburger, className: "active" },
  ];

  togglePairs.forEach(({ el, className }) => {
    el?.classList.toggle(className);
  });

  document.body.style.overflow = isOpen ? "" : "hidden";
}

//  Event Listeners ကို Array နဲ့ စုပြီး တပ်
const menuTriggers = [hamburger, menuOverlay].filter(Boolean);
menuTriggers.forEach((el) => {
  el?.addEventListener("click", toggleMenu);
});

// Nav links ကို event delegation
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNav?.classList.contains("open")) {
      toggleMenu();
    }
  });
});

//  Scroll Effects Handler (Single listener, array-based)
function handleScrollEffects() {
  // Navbar scroll effect
  scrollConfigs.forEach((config) => {
    const el = document.getElementById(config.id);
    if (el) {
      const shouldAdd = window.scrollY > config.threshold;
      config.action(el, shouldAdd);
    }
  });

  // Reveal animations
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

// Single scroll event listener
window.addEventListener("scroll", handleScrollEffects);

// Load event မှာ initial reveal check
window.addEventListener("load", () => {
  revealElements.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

//  Form Submit Handler - Array-based config နဲ့ scalable လုပ်
const formConfigs = [
  {
    id: "contactForm",
    onSuccess: (form) => {
      alert("Thank you! We will get back to you within 24 hours.");
      form.reset();
    },
  },
];

formConfigs.forEach((config) => {
  const form = document.getElementById(config.id);
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    config.onSuccess?.(e.target);
  });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show/Hide button on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

// Click to scroll top
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
