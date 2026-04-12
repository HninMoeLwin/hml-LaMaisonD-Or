// 1. Configuration & Element Selection
// ========================================
const elementIds = [
  "hamburger",
  "mobileNav",
  "menuOverlay",
  "navbar",
  "typewriter",
  "scrollTopBtn", // Added Scroll Button ID
];

const elements = elementIds.reduce((acc, id) => {
  acc[id] = document.getElementById(id);
  return acc;
}, {});

const { hamburger, mobileNav, menuOverlay, navbar, typewriter, scrollTopBtn } =
  elements;

const CONFIG = {
  scroll: {
    navbar: { threshold: 50, class: "scrolled" },
    reveal: { offset: 100 },
    topButton: { threshold: 300 }, // Show button after 300px scroll
  },
  slider: {
    interval: 5000,
    slideClass: "testimonial-slide",
    dotClass: "dot",
    activeClass: "active",
  },
  typewriter: {
    delay: 80,
    startDelay: 500,
  },
};

// Query Elements
const revealElements = Array.from(document.querySelectorAll(".reveal"));
const navLinks = Array.from(mobileNav?.querySelectorAll("a") || []);
const slides = Array.from(document.querySelectorAll(CONFIG.slider.slideClass));
const dots = Array.from(document.querySelectorAll(CONFIG.slider.dotClass));

// ========================================
// 2. Menu Toggle Functionality
// ========================================
function toggleMenu() {
  const isOpen = mobileNav?.classList.contains("open");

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

const menuTriggers = [hamburger, menuOverlay].filter(Boolean);
menuTriggers.forEach((el) => el?.addEventListener("click", toggleMenu));

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNav?.classList.contains("open")) toggleMenu();
  });
});

// ========================================
// 3. Scroll Effects (Navbar, Reveal, Top Button)
// ========================================
function handleScrollEffects() {
  const scrollY = window.scrollY;

  // 1. Navbar Effect
  if (navbar) {
    const { threshold, class: className } = CONFIG.scroll.navbar;
    navbar.classList.toggle(className, scrollY > threshold);
  }

  // 2. Reveal Animations
  const { offset } = CONFIG.scroll.reveal;
  revealElements.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - offset) {
      el.classList.add("active");
    }
  });

  // 3. Scroll to Top Button Visibility
  if (scrollTopBtn) {
    const { threshold } = CONFIG.scroll.topButton;
    if (scrollY > threshold) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  }
}

window.addEventListener("scroll", handleScrollEffects);
window.addEventListener("load", handleScrollEffects);

// ========================================
// 4. Scroll to Top Action
// ========================================
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ========================================
// 5. Testimonial Slider Module
// ========================================
const SliderModule = (() => {
  let current = 0;
  let autoSlideInterval;

  const { interval, activeClass } = CONFIG.slider;

  const showSlide = (index) => {
    [slides, dots].forEach((collection) => {
      collection.forEach((el) => el.classList.remove(activeClass));
    });
    slides[index]?.classList.add(activeClass);
    dots[index]?.classList.add(activeClass);
    current = index;
  };

  const next = () => showSlide((current + 1) % slides.length);
  const prev = () => showSlide((current - 1 + slides.length) % slides.length);

  const startAuto = () => {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(next, interval);
  };

  const stopAuto = () => {
    if (autoSlideInterval) {
      clearInterval(autoSlideInterval);
      autoSlideInterval = null;
    }
  };
  const init = () => {
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        stopAuto();
        startAuto();
      });
    });

    // Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? next() : prev();
        stopAuto();
        startAuto();
      }
    };

    if (slides.length > 0) {
      slides[0].addEventListener("touchstart", handleTouchStart);
      slides[0].addEventListener("touchend", handleTouchEnd);

      // Pause on hover
      const sliderContainer = slides[0].parentElement;
      sliderContainer?.addEventListener("mouseenter", stopAuto);
      sliderContainer?.addEventListener("mouseleave", startAuto);
    }

    startAuto();
  };

  return { init, next, prev, showSlide, startAuto, stopAuto };
})();

if (slides.length > 0 && dots.length > 0) {
  SliderModule.init();
}

// ========================================
// 6. Typewriter Effect Module
// ========================================
const TypewriterModule = (() => {
  let charIndex = 0;
  let timeoutId;

  const type = (element, text, config, callback) => {
    const { delay } = config;
    if (charIndex < text.length) {
      element.textContent += text.charAt(charIndex++);
      timeoutId = setTimeout(
        () => type(element, text, config, callback),
        delay,
      );
    } else {
      callback?.();
    }
  };

  const clear = () => {
    if (timeoutId) clearTimeout(timeoutId);
    charIndex = 0;
  };

  const init = (element, options = {}) => {
    if (!element) return;
    const config = { ...CONFIG.typewriter, ...options };
    const originalText = element.textContent;
    element.textContent = "";

    const start = () => {
      clear();
      type(element, originalText, config, options.onComplete);
    };

    setTimeout(start, config.startDelay);
    return { clear, restart: start };
  };

  return { init };
})();

window.addEventListener("load", () => {
  if (typewriter) {
    TypewriterModule.init(typewriter, {
      onComplete: () => console.log("Typing complete! ✨"),
    });
  }
});
