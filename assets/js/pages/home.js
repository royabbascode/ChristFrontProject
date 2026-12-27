const FEATURED_COUNT = 6;

function renderFeaturedProducts() {
  const container = document.querySelector("#featured-products");
  renderProducts(container, products.slice(0, FEATURED_COUNT));
}

function preventNewsletterSubmit() {
  const form = document.querySelector("#newsletter-form");
  form.addEventListener("submit", (event) => event.preventDefault());
}

renderFeaturedProducts();
preventNewsletterSubmit();
