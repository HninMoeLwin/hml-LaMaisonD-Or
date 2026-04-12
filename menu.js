const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");
const menuOverlay = document.getElementById("menuOverlay");
const navbar = document.getElementById("navbar");

function toggleMenu() {
  const open = mobileNav.classList.contains("open");
  mobileNav.classList.toggle("open");
  menuOverlay.classList.toggle("open");
  hamburger.classList.toggle("active");
  document.body.style.overflow = open ? "" : "hidden";
}

// 👉 Array ထဲထည့်ပြီး event listener တွေကို loop နဲ့ handle
const toggleTargets = [hamburger, menuOverlay];

toggleTargets.forEach((el) => el.addEventListener("click", toggleMenu));

// mobile nav links
Array.from(mobileNav.querySelectorAll("a")).forEach((link) =>
  link.addEventListener("click", () => {
    if (mobileNav.classList.contains("open")) toggleMenu();
  }),
);

// scroll effects (array style)
const scrollHandlers = [
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  },

  () => {
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  },
];

// scroll event (single listener for all)
window.addEventListener("scroll", () => {
  scrollHandlers.forEach((fn) => fn());
});

// load event (reuse same reveal logic)
window.addEventListener("load", () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

// tab buttons (array optimized)
const tabButtons = document.querySelectorAll(".tab-btn");

tabButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    document.querySelectorAll(".menu-card").forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;

      card.style.display = match ? "block" : "none";
    });
  }),
);
// ===== Scroll To Top Button =====
const scrollBtn = document.getElementById("scrollToTop");

// show / hide on scroll (array style)
const scrollTopHandlers = [
  () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  },
];

// scroll event
window.addEventListener("scroll", () => {
  scrollTopHandlers.forEach((fn) => fn());
});

// click -> scroll to top
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
