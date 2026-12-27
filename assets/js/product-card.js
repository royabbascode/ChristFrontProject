function formatPrice(price) {
  return `$${price}`;
}

function getProductUrl(product) {
  return `product-detail.html?id=${product.id}`;
}

function createNewLabel(product) {
  return product.isNew ? '<span class="product-label">New</span>' : "";
}

function createProductCard(product) {
  const url = getProductUrl(product);

  return `
    <article class="product-card">
      <div class="product-media">
        <a href="${url}">
          <img src="${product.images[0]}" alt="${product.name}">
        </a>
        <button type="button" class="wishlist-toggle" data-toggle-wishlist="${product.id}" aria-label="Add ${product.name} to wishlist">
          <i class="fa fa-heart-o"></i>
        </button>
        ${createNewLabel(product)}
      </div>
      <h3 class="product-name"><a href="${url}">${product.name}</a></h3>
      <a class="product-category" href="#" data-inactive-link>${product.category}</a>
      <p class="product-price">${formatPrice(product.price)}</p>
      <button type="button" class="button button-dark" data-add-to-cart="${product.id}">Add to cart</button>
    </article>
  `;
}

function renderProducts(container, list) {
  container.innerHTML = list
    .map((product) => `<div class="col-12 col-md-6 col-lg-4">${createProductCard(product)}</div>`)
    .join("");
  updateWishlistButtons();
}

function createPanelItem(product, details) {
  const url = getProductUrl(product);

  return `
    <li class="panel-item">
      <a class="panel-image" href="${url}"><img src="${product.images[0]}" alt="${product.name}"></a>
      <div class="panel-info">
        <a class="panel-name" href="${url}">${product.name}</a>
        ${details}
      </div>
    </li>
  `;
}

function createRemoveButton(attribute, product) {
  return `<button type="button" class="panel-remove" ${attribute}="${product.id}" aria-label="Remove ${product.name}"><i class="fa fa-trash-o"></i></button>`;
}
