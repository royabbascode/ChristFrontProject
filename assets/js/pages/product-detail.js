const detailContainer = document.querySelector("#product-detail");
const productId = Number(new URLSearchParams(window.location.search).get("id"));
const product = findProduct(productId);

let activeImage = 0;

function wrapIndex(index) {
  return (index + product.images.length) % product.images.length;
}

function createThumbnail(index) {
  return `
    <button type="button" class="thumbnail" data-image="${index}" aria-label="Show image ${index + 1}">
      <img src="${product.images[index]}" alt="${product.name}, view ${index + 1}">
    </button>
  `;
}

function showImage(index) {
  activeImage = wrapIndex(index);

  const mainImage = document.querySelector("#main-image");
  mainImage.src = product.images[activeImage];
  mainImage.alt = `${product.name}, view ${activeImage + 1}`;

  document.querySelector("#thumbnail-list").innerHTML = [-1, 0, 1]
    .map((offset) => createThumbnail(wrapIndex(activeImage + offset)))
    .join("");
}

function createStars() {
  return Array.from({ length: 5 }, (_, index) => `<i class="fa ${index < product.rating ? "fa-star" : "fa-star-o"}"></i>`).join("");
}

function createColorOption(color, index) {
  return `
    <label class="color-option">
      <input type="radio" name="color" value="${color}" aria-label="${color}" ${index === 0 ? "checked" : ""}>
      <span class="color-${color}"><i class="fa fa-check"></i></span>
    </label>
  `;
}

function fillProduct() {
  document.querySelector("#product-title").textContent = product.name;
  document.querySelector("#product-rating").innerHTML = createStars();
  document.querySelector("#product-rating").setAttribute("aria-label", `Rated ${product.rating} out of 5`);
  document.querySelector("#product-price").textContent = formatPrice(product.price);
  document.querySelector("#product-description").textContent = product.description;
  document.querySelector("#color-list").innerHTML = product.colors.map(createColorOption).join("");
  document.querySelector("#add-button").dataset.addToCart = product.id;
  document.querySelector("#wishlist-button").dataset.toggleWishlist = product.id;
}

function changeInputQuantity(step) {
  const input = document.querySelector("#quantity");
  input.value = Math.max(1, (parseInt(input.value, 10) || 1) + step);
}

function handleDetailClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.image) showImage(Number(button.dataset.image));
  if (button.dataset.imageStep) showImage(activeImage + Number(button.dataset.imageStep));
  if (button.dataset.quantityStep) changeInputQuantity(Number(button.dataset.quantityStep));
}

function showNotFound() {
  detailContainer.hidden = true;
  document.querySelector("#not-found").hidden = false;
}

function initProductPage() {
  if (!product) {
    showNotFound();
    return;
  }

  fillProduct();
  showImage(0);
  updateWishlistButtons();
  detailContainer.addEventListener("click", handleDetailClick);
  document.querySelector("#quantity").addEventListener("change", () => changeInputQuantity(0));
}

initProductPage();
