// ========================================
// 1. Configuration & Element Selection
// ========================================
const menuIds = ["hamburger", "mobileNav", "menuOverlay"];
const menuElements = menuIds.map((id) => document.getElementById(id));
const [hamburger, mobileNav, menuOverlay] = menuElements;

const scrollConfigs = [
  { id: "navbar", threshold: 50, class: "scrolled", type: "toggle" },
  { id: "stats", threshold: 50, class: "animate", type: "counter" },
  { id: "scrollTopBtn", threshold: 300, type: "button" }, // Added Scroll Button Config
];

const revealElements = Array.from(document.querySelectorAll(".reveal"));
const counters = Array.from(
  document.querySelectorAll(".stat-number[data-target]"),
);
const navLinks = Array.from(mobileNav?.querySelectorAll("a") || []);
const scrollTopBtn = document.getElementById("scrollTopBtn");

// ========================================
// 2. Menu Toggle Function
// ========================================
function toggleMenu() {
  const isOpen = mobileNav?.classList.contains("open");

  const togglePairs = [
    { el: mobileNav, cls: "open" },
    { el: menuOverlay, cls: "open" },
    { el: hamburger, cls: "active" },
  ];

  togglePairs.forEach(({ el, cls }) => el?.classList.toggle(cls));
  document.body.style.overflow = isOpen ? "" : "hidden";
}

const menuTriggers = [hamburger, menuOverlay].filter(Boolean);
menuTriggers.forEach((el) => el?.addEventListener("click", toggleMenu));

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNav?.classList.contains("open")) toggleMenu();
  });
});

// ========================================
// 3. Scroll to Top Functionality
// ========================================
function toggleScrollTopButton() {
  if (!scrollTopBtn) return;
  const config = scrollConfigs.find((c) => c.type === "button");
  if (config) {
    scrollTopBtn.classList.toggle("show", window.scrollY > config.threshold);
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", scrollToTop);
}

// ========================================
// 4. Scroll Effects Handler
// ========================================
function handleScrollEffects() {
  // Navbar scroll effect
  const navbarConfig = scrollConfigs.find((c) => c.id === "navbar");
  if (navbarConfig) {
    const el = document.getElementById(navbarConfig.id);
    el?.classList.toggle(
      navbarConfig.class,
      window.scrollY > navbarConfig.threshold,
    );
  }

  // Reveal animations
  revealElements.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });

  // Counter animations (run once)
  const statsConfig = scrollConfigs.find((c) => c.type === "counter");
  if (statsConfig && !window.countersAnimated) {
    const statsSection = document.getElementById(statsConfig.id);
    if (
      statsSection?.getBoundingClientRect().top <
      window.innerHeight - statsConfig.threshold
    ) {
      window.countersAnimated = true;
      counters.forEach((counter) => {
        const target = +counter.dataset.target;
        const increment = target / 120;
        let current = 0;

        const animateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(animateCounter);
          } else {
            counter.textContent = `${target}${suffix}`;
          }
        };
        animateCounter();
      });
    }
  }

  // Scroll to Top Button visibility
  toggleScrollTopButton();
}

// Single scroll event listener
window.addEventListener("scroll", handleScrollEffects);

// Load event for initial checks
window.addEventListener("load", () => {
  revealElements.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
  toggleScrollTopButton(); // Check button visibility on load
});
// ========================================
// 5. Counter Animation Config (Optional)
// ========================================
const counterConfigs = counters.map((c) => ({
  element: c,
  target: +c.dataset.target,
  duration: 120,
  suffix: "+",
}));

function animateCountersWithConfig(configs) {
  configs.forEach(({ element, target, duration, suffix }) => {
    const increment = target / duration;
    let current = 0;

    const step = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.ceil(current);
        requestAnimationFrame(step);
      } else {
        element.textContent = `${target}${suffix}`;
      }
    };
    step();
  });
}
