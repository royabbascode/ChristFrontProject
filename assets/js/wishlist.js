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
  updateWishlistButtons();
  document.dispatchEvent(new Event("wishlist:change"));
}
