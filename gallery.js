//  Configuration: Elements & Settings ကို Array/Object နဲ့ စု
const elementIds = [
  "hamburger",
  "mobileNav",
  "menuOverlay",
  "navbar",
  "lightbox",
];
const elements = elementIds.reduce((acc, id) => {
  acc[id] = document.getElementById(id);
  return acc;
}, {});

const { hamburger, mobileNav, menuOverlay, navbar, lightbox } = elements;
const lightboxImg = lightbox?.querySelector("img");
const closeBtn = lightbox?.querySelector(".close-lightbox");

//  Scroll Configurations Array
const scrollConfigs = [
  {
    id: "navbar",
    threshold: 50,
    class: "scrolled",
    action: (el, shouldAdd) => el.classList.toggle("scrolled", shouldAdd),
  },
];

//  Reveal Elements ကို Array ပြောင်း
const revealElements = Array.from(document.querySelectorAll(".reveal"));
const navLinks = Array.from(mobileNav?.querySelectorAll("a") || []);

//  Gallery Elements ကို Array အဖြစ် စု
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

//  Menu Toggle Function (Array-based toggling)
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

//  Event Listeners ကို Array နဲ့ စု
const menuTriggers = [hamburger, menuOverlay].filter(Boolean);
menuTriggers.forEach((el) => {
  el?.addEventListener("click", toggleMenu);
});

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

//  Gallery Filter Logic (Array-based)
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // 1. Remove 'active' from all buttons
    filterButtons.forEach((b) => b.classList.remove("active"));

    // 2. Add 'active' to clicked button    btn.classList.add("active");

    // 3. Get filter value
    const filterValue = btn.dataset.filter;

    // 4. Filter gallery items using Array methods
    galleryItems.forEach((item) => {
      const category = item.dataset.category;
      const shouldShow = filterValue === "all" || category === filterValue;

      // Use style.display to show/hide
      item.style.display = shouldShow ? "block" : "none";

      // Optional: Add animation class for smoother transition
      if (shouldShow) {
        item.classList.add("fade-in");
      } else {
        item.classList.remove("fade-in");
      }
    });
  });
});

//  Lightbox Logic (Array-based & Event Delegation)
function openLightbox(src) {
  if (lightbox && lightboxImg) {
    lightboxImg.src = src;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}
function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    // Clear src after animation to prevent flicker on next open
    setTimeout(() => {
      if (lightboxImg) lightboxImg.src = "";
    }, 300);
  }
}

// Method 1: Attach click events to each gallery item (Simple)
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    if (img) {
      openLightbox(img.src);
    }
  });
});

// Method 2: Event Delegation for Close Button & Background Click (More Efficient)
if (lightbox) {
  // Close button click
  closeBtn?.addEventListener("click", closeLightbox);

  // Background click (clicking outside the image)
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Optional: Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });
}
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
