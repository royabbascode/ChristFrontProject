const detailContainer = document.querySelector("#product-detail");
const productId = Number(new URLSearchParams(window.location.search).get("id"));
const product = findProduct(productId);

const SLIDE_OPTIONS = { duration: 300, easing: "ease" };

let activeImage = 0;

function wrapIndex(index) {
  return (index + product.images.length) % product.images.length;
}

function createThumbnail(offset) {
  const index = wrapIndex(activeImage + offset);

  return `
    <button type="button" class="thumbnail" data-offset="${offset}" aria-label="Show image ${index + 1}">
      <img src="${product.images[index]}" alt="${product.name}, view ${index + 1}">
    </button>
  `;
}

function renderGallery() {
  const mainImage = document.querySelector("#main-image");
  mainImage.src = product.images[activeImage];
  mainImage.alt = `${product.name}, view ${activeImage + 1}`;

  document.querySelector("#thumbnail-list").innerHTML = [-2, -1, 0, 1, 2].map(createThumbnail).join("");
}

function slideThumbnails(step) {
  const list = document.querySelector("#thumbnail-list");
  const distance = list.children[1].offsetTop - list.children[0].offsetTop;
  const end = getComputedStyle(list).transform;
  const start = new DOMMatrix(end).translate(0, step * distance).toString();

  list.animate([{ transform: start }, { transform: end }], SLIDE_OPTIONS);
}

function slideMainImage(leavingImage, step) {
  const mainImage = document.querySelector("#main-image");
  mainImage.after(leavingImage);

  mainImage.animate([{ transform: `translateX(${step * 100}%)` }, { transform: "none" }], SLIDE_OPTIONS);
  leavingImage
    .animate([{ transform: "none" }, { transform: `translateX(${step * -100}%)` }], SLIDE_OPTIONS)
    .finished.then(() => leavingImage.remove());
}

function createLeavingImage() {
  const image = document.querySelector("#main-image").cloneNode();
  image.removeAttribute("id");
  image.className = "leaving-image";
  image.alt = "";
  return image;
}

function showImage(step) {
  if (!step) return;

  const leavingImage = createLeavingImage();
  activeImage = wrapIndex(activeImage + step);
  renderGallery();
  slideThumbnails(step);
  slideMainImage(leavingImage, step);
}

function createStars() {
  return Array.from({ length: 5 }, (_, index) => `<i class="fa ${index < product.rating ? "fa-star" : "fa-star-o"}"></i>`).join("");
}

function createColorOption(color) {
  return `
    <label class="color-option">
      <input type="radio" name="color" value="${color}" aria-label="${color}">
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

  if (button.dataset.offset) showImage(Number(button.dataset.offset));
  if (button.dataset.imageStep) showImage(Number(button.dataset.imageStep));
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
  renderGallery();
  updateWishlistButtons();
  detailContainer.addEventListener("click", handleDetailClick);
  document.querySelector("#quantity").addEventListener("change", () => changeInputQuantity(0));
}

initProductPage();
