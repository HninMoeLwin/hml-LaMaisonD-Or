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

document.querySelectorAll(".filter-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document
      .querySelectorAll(".gallery-item")
      .forEach(
        (item) =>
          (item.style.display =
            filter === "all" || item.dataset.category === filter
              ? "block"
              : "none"),
      );
  }),
);

const lightbox = document.getElementById("lightbox"),
  lightboxImg = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImg.src = item.querySelector("img").src;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});
lightbox.querySelector(".close-lightbox").addEventListener("click", () => {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }
});
