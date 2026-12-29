function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initScrollTopLinks() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-scroll-top]")) {
      event.preventDefault();
      scrollToTop();
    }
  });
}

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
  document.querySelector(".scroll-up").addEventListener("click", scrollToTop);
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

function renderLists() {
  renderCart();
  renderWishlist();
}

function handleListClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const { addToCart: addId, toggleWishlist: toggleId, removeFromCart: cartId, removeFromWishlist: wishId, cartStep, productId } = button.dataset;

  if (addId) {
    const quantityInput = button.dataset.quantityFrom && document.querySelector(button.dataset.quantityFrom);
    addToCart(Number(addId), quantityInput ? Number(quantityInput.value) : 1);
  }
  if (toggleId) toggleWishlist(Number(toggleId));
  if (cartId) removeFromCart(Number(cartId));
  if (wishId) removeFromWishlist(Number(wishId));
  if (cartStep) changeQuantity(Number(productId), Number(cartStep));
}

disableInactiveLinks();
initScrollTopLinks();
initScrollEffects();
initSearchToggle();
document.addEventListener("click", handleListClick);
window.addEventListener("pageshow", renderLists);
renderLists();
