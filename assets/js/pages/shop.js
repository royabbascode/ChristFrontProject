const PRODUCTS_PER_PAGE = 6;
const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);

const shopSection = document.querySelector("#shop-products");
const productGrid = document.querySelector("#product-grid");
const pagination = document.querySelector("#pagination");

let currentPage = 1;

function getPageProducts(page) {
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  return products.slice(start, start + PRODUCTS_PER_PAGE);
}

function createPageButton(page) {
  return `<button type="button" class="page-button" data-page="${page}" aria-label="Page ${page}">${page}</button>`;
}

function createArrowButton(step, icon, label) {
  return `<button type="button" class="page-button page-arrow" data-step="${step}" aria-label="${label}"><i class="bi ${icon}"></i></button>`;
}

function renderPagination() {
  const pageButtons = Array.from({ length: totalPages }, (_, index) => createPageButton(index + 1));

  pagination.innerHTML = [
    createArrowButton(-1, "bi-chevron-left", "Previous page"),
    ...pageButtons,
    createArrowButton(1, "bi-chevron-right", "Next page"),
  ].join("");
}

function updatePagination() {
  pagination.querySelectorAll("[data-page]").forEach((button) => {
    const isCurrent = Number(button.dataset.page) === currentPage;
    button.classList.toggle("active", isCurrent);
    button.toggleAttribute("aria-current", isCurrent);
  });

  pagination.querySelector('[data-step="-1"]').hidden = currentPage === 1;
  pagination.querySelector('[data-step="1"]').hidden = currentPage === totalPages;
}

function showPage(page) {
  currentPage = page;
  renderProducts(productGrid, getPageProducts(page));
  updatePagination();
}

function handlePaginationClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const page = button.dataset.page
    ? Number(button.dataset.page)
    : currentPage + Number(button.dataset.step);

  showPage(page);
  shopSection.scrollIntoView({ behavior: "smooth" });
}

renderPagination();
showPage(currentPage);
pagination.addEventListener("click", handlePaginationClick);
