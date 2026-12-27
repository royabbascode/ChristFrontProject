function disableInactiveLinks() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-inactive-link]")) {
      event.preventDefault();
    }
  });
}

function toggleStickyElements() {
  const headerTop = document.querySelector(".header-top");
  const headerNav = document.querySelector(".header-nav");
  const scrollUpButton = document.querySelector(".scroll-up");

  headerNav.classList.toggle("stick", window.scrollY >= headerTop.offsetHeight);
  scrollUpButton.classList.toggle("visible", window.scrollY > 100);
}

function initScrollEffects() {
  window.addEventListener("scroll", toggleStickyElements, { passive: true });
  document.querySelector(".scroll-up").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  toggleStickyElements();
}

function initSearchToggle() {
  const toggle = document.querySelector(".search-toggle");
  const form = document.querySelector(".search-form");

  toggle.addEventListener("click", () => {
    const isOpen = form.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.querySelector("i").className = isOpen ? "ion-android-close" : "ion-ios-search-strong";
  });
  form.addEventListener("submit", (event) => event.preventDefault());
}

disableInactiveLinks();
initScrollEffects();
initSearchToggle();
