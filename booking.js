//  Configuration Arrays
const menuElements = ["hamburger", "mobileNav", "menuOverlay"].map((id) =>
  document.getElementById(id),
);
const [hamburger, mobileNav, menuOverlay] = menuElements;

const scrollConfigs = [
  { id: "navbar", threshold: 50, class: "scrolled" },
  { id: "scrollTopBtn", threshold: 400, class: "show" },
];

const revealElements = Array.from(document.querySelectorAll(".reveal"));
const navLinks = Array.from(mobileNav?.querySelectorAll("a") || []);

// Menu Toggle Function
function toggleMenu() {
  const isOpen = mobileNav?.classList.contains("open");

  // Array နဲ့ class တွေကို toggle လုပ်
  [mobileNav, menuOverlay, hamburger].forEach((el) => {
    el?.classList.toggle("open") || el?.classList.toggle("active");
  });

  // body overflow ကို condition နဲ့ တွက်
  document.body.style.overflow = isOpen ? "" : "hidden";
}

//  Event Listeners ကို Array နဲ့ စုပြီး တပ်
const menuTriggers = [hamburger, menuOverlay].filter((el) => el);
menuTriggers.forEach((el) => el?.addEventListener("click", toggleMenu));

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNav?.classList.contains("open")) toggleMenu();
  });
});

//  Scroll Effects ကို Array နဲ့ Manage လုပ်
function handleScrollEffects() {
  scrollConfigs.forEach((config) => {
    const element = document.getElementById(config.id);
    if (element) {
      const shouldAdd = window.scrollY > config.threshold;
      element.classList.toggle(config.class, shouldAdd);
    }
  });

  // Reveal Animation
  revealElements.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

// Scroll Event ကို တစ်ခုတည်း သုံးပြီး အားလုံးကို Manage လုပ်
window.addEventListener("scroll", handleScrollEffects);

// Load Event မှာလည်း reveal စစ်
window.addEventListener("load", () => {
  revealElements.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

//  Form Submit Handler
const reservationForm = document.getElementById("reservationForm");
reservationForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Reservation Request Sent! Check your email for confirmation.");
  e.target.reset();
});

//  Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");
scrollTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ⌨ Keyboard Support (Home key)
document.addEventListener("keydown", (e) => {
  if (e.key === "Home") {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});
