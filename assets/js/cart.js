const CART_KEY = "christ-cart";

function isValidCartItem(item) {
  return Boolean(item && findProduct(item.productId) && Number.isInteger(item.quantity) && item.quantity > 0);
}

function getCart() {
  return readList(CART_KEY).filter(isValidCartItem);
}

function saveCart(cart) {
  writeList(CART_KEY, cart);
  renderCart();
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const item = cart.find((entry) => entry.productId === productId);

  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  saveCart(cart);
}

function changeQuantity(productId, step) {
  const cart = getCart();
  const item = cart.find((entry) => entry.productId === productId);
  if (!item) return;

  item.quantity = Math.max(1, item.quantity + step);
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.productId !== productId));
}

function createCartItem({ productId, quantity }) {
  const product = findProduct(productId);

  return createPanelItem(product, `
    <p class="panel-price">${formatPrice(product.price)} &times; ${quantity} = ${formatPrice(product.price * quantity)}</p>
    <div class="panel-quantity">
      <button type="button" data-cart-step="-1" data-product-id="${productId}" aria-label="Decrease quantity"><i class="fa fa-minus"></i></button>
      <span>${quantity}</span>
      <button type="button" data-cart-step="1" data-product-id="${productId}" aria-label="Increase quantity"><i class="fa fa-plus"></i></button>
    </div>
    ${createRemoveButton("data-remove-from-cart", product)}
  `);
}

function createCartSummary(cart) {
  const total = cart.reduce((sum, item) => sum + findProduct(item.productId).price * item.quantity, 0);

  return `
    <p class="panel-total">Total <span>${formatPrice(total)}</span></p>
    <a class="panel-checkout" href="#" data-inactive-link>Check out</a>
  `;
}

function renderCart() {
  const cart = getCart();
  const panel = document.querySelector("#cart-panel");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelector("[data-cart-count]").textContent = count;
  panel.innerHTML = cart.length
    ? `<ul class="panel-list">${cart.map(createCartItem).join("")}</ul>${createCartSummary(cart)}`
    : '<p class="panel-empty">Your cart is empty.</p>';
}
