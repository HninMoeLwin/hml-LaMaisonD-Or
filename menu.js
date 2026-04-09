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

document.querySelectorAll(".tab-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".menu-card").forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.category === filter ? "block" : "none";
    });
  }),
);
