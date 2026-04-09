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
window.addEventListener("scroll", () =>
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50),
);

document.querySelectorAll(".reveal").forEach((el) =>
  window.addEventListener("scroll", () => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100)
      el.classList.add("active");
  }),
);
window.addEventListener("load", () =>
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100)
      el.classList.add("active");
  }),
);

let countersAnimated = false;
const counters = document.querySelectorAll(".stat-number[data-target]");
window.addEventListener("scroll", () => {
  if (countersAnimated) return;
  if (
    document.getElementById("stats").getBoundingClientRect().top <
    window.innerHeight - 50
  ) {
    countersAnimated = true;
    counters.forEach((c) => {
      const target = +c.dataset.target,
        inc = target / 120;
      let current = 0;
      const update = () => {
        current += inc;
        if (current < target) {
          c.textContent = Math.ceil(current);
          requestAnimationFrame(update);
        } else c.textContent = target + "+";
      };
      update();
    });
  }
});
