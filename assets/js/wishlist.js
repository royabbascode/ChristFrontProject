const WISHLIST_KEY = "christ-wishlist";

function getWishlist() {
  return [...new Set(readList(WISHLIST_KEY))].filter(findProduct);
}

function saveWishlist(ids) {
  writeList(WISHLIST_KEY, ids);
  renderWishlist();
}

function removeFromWishlist(productId) {
  saveWishlist(getWishlist().filter((id) => id !== productId));
}

function toggleWishlist(productId) {
  const ids = getWishlist();

  if (ids.includes(productId)) {
    removeFromWishlist(productId);
  } else {
    saveWishlist([...ids, productId]);
  }
}

function createWishlistItem(productId) {
  const product = findProduct(productId);

  return createPanelItem(product, `
    <p class="panel-price">${formatPrice(product.price)}</p>
    <button type="button" class="panel-add" data-add-to-cart="${productId}">Add to cart</button>
    ${createRemoveButton("data-remove-from-wishlist", product)}
  `);
}

function updateWishlistButtons() {
  const ids = getWishlist();

  document.querySelectorAll("[data-toggle-wishlist]").forEach((button) => {
    const isSaved = ids.includes(Number(button.dataset.toggleWishlist));
    const icon = button.querySelector("i");
    icon.classList.toggle("fa-heart", isSaved);
    icon.classList.toggle("fa-heart-o", !isSaved);
    button.setAttribute("aria-pressed", isSaved);
  });
}

function renderWishlist() {
  const ids = getWishlist();

  document.querySelector("[data-wishlist-count]").textContent = ids.length;
  document.querySelector("#wishlist-panel").innerHTML = ids.length
    ? `<ul class="panel-list">${ids.map(createWishlistItem).join("")}</ul>`
    : '<p class="panel-empty">Your wishlist is empty.</p>';
  updateWishlistButtons();
}
