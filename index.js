document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Mobile Menu Toggle ---
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobileNav");
  const menuOverlay = document.getElementById("menuOverlay");
  const navLinks = document.querySelectorAll(".mobile-nav a");

  function toggleMenu() {
    hamburger.classList.toggle("active");
    mobileNav.classList.toggle("open");
    menuOverlay.classList.toggle("open");
    document.body.style.overflow = mobileNav.classList.contains("open")
      ? "hidden"
      : "";
  }

  if (hamburger) {
    hamburger.addEventListener("click", toggleMenu);
    menuOverlay.addEventListener("click", toggleMenu);
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileNav.classList.contains("open")) toggleMenu();
      });
    });
  }

  // --- 2. Navbar Scroll Effect ---
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  // --- 3. Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll(".reveal");
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach((el) => {
      if (el.getBoundingClientRect().top < windowHeight - 100) {
        el.classList.add("active");
      }
    });
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // --- 4. Scroll to Top Button ---
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      scrollTopBtn.classList.toggle("show", window.scrollY > 300);
    });
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --- 5. TESTIMONIAL SLIDER (FIXED) ---
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".dot");
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }
  function startSlideTimer() {
    slideInterval = setInterval(nextSlide, 5000);
  }
  function stopSlideTimer() {
    clearInterval(slideInterval);
  }

  if (slides.length > 0 && dots.length > 0) {
    // Dot click events
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        stopSlideTimer();
        showSlide(index);
        startSlideTimer();
      });
    });

    // Swipe support
    let touchStartX = 0,
      touchEndX = 0;
    const sliderContainer = document.querySelector(".testimonial-slider");

    if (sliderContainer) {
      sliderContainer.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
          stopSlideTimer();
        },
        { passive: true },
      );
      sliderContainer.addEventListener(
        "touchend",
        (e) => {
          touchEndX = e.changedTouches[0].screenX;
          const diff = touchStartX - touchEndX;
          if (Math.abs(diff) > 50) {
            diff > 0 ? nextSlide() : showSlide(currentSlide - 1);
          }
          startSlideTimer();
        },
        { passive: true },
      );

      // Pause on hover
      sliderContainer.addEventListener("mouseenter", stopSlideTimer);
      sliderContainer.addEventListener("mouseleave", startSlideTimer);
    }

    startSlideTimer();
  }

  // --- 6. Typewriter Effect ---
  const typewriterElement = document.getElementById("typewriter");
  if (typewriterElement) {
    const text = typewriterElement.textContent;
    typewriterElement.textContent = "";
    let i = 0;
    function typeWriter() {
      if (i < text.length) {
        typewriterElement.textContent += text.charAt(i++);
        setTimeout(typeWriter, 80);
      }
    }
    setTimeout(typeWriter, 500);
  }
});
