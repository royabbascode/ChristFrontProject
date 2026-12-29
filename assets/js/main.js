const SCROLL_DURATION = 500;

function scrollToTop() {
  const startPosition = window.scrollY;
  const startTime = performance.now();

  function step(currentTime) {
    const progress = Math.min(Math.max((currentTime - startTime) / SCROLL_DURATION, 0), 1);
    window.scrollTo({ top: startPosition * (1 - progress), behavior: "instant" });

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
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

const NOTICE_DURATION = 2000;
let noticeTimer;

function createNotice() {
  const notice = document.createElement("div");
  notice.className = "cart-notice";
  notice.setAttribute("role", "status");
  document.body.append(notice);
  return notice;
}

const cartNotice = createNotice();

function showCartNotice(productId) {
  cartNotice.textContent = `${findProduct(productId).name} added to cart`;
  cartNotice.classList.add("visible");

  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => cartNotice.classList.remove("visible"), NOTICE_DURATION);
}

function handleListClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const { addToCart: addId, toggleWishlist: toggleId, removeFromCart: cartId, removeFromWishlist: wishId, cartStep, productId } = button.dataset;

  if (addId) {
    const quantityInput = button.dataset.quantityFrom && document.querySelector(button.dataset.quantityFrom);
    addToCart(Number(addId), quantityInput ? Number(quantityInput.value) : 1);
    showCartNotice(Number(addId));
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
