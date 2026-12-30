const FEATURED_COUNT = 6;

function renderFeaturedProducts() {
  const container = document.querySelector("#featured-products");
  renderProducts(container, products.slice(0, FEATURED_COUNT));
}

function preventNewsletterSubmit() {
  const form = document.querySelector("#newsletter-form");
  form.addEventListener("submit", (event) => event.preventDefault());
}

const DRAG_DISTANCE = 50;

function initHeroDrag() {
  const hero = document.querySelector("#hero");
  const carousel = bootstrap.Carousel.getOrCreateInstance(hero);
  let startX = null;

  hero.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("a, button")) return;

    event.preventDefault();
    startX = event.clientX;
  });

  window.addEventListener("pointerup", (event) => {
    if (startX === null) return;

    const distance = event.clientX - startX;
    startX = null;

    if (Math.abs(distance) < DRAG_DISTANCE) return;

    if (distance < 0) {
      carousel.next();
    } else {
      carousel.prev();
    }
  });
}

renderFeaturedProducts();
preventNewsletterSubmit();
initHeroDrag();
