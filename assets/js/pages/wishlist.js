const wishlistBody = document.querySelector("#wishlist-body");

function createWishlistRow(productId, index) {
  const product = findProduct(productId);
  const url = getProductUrl(product);

  return `
    <tr>
      <td>${index + 1}</td>
      <td><a class="table-image" href="${url}"><img src="${product.images[0]}" alt="${product.name}"></a></td>
      <td><a class="table-name" href="${url}">${product.name}</a></td>
      <td><span class="in-stock">In stock</span></td>
      <td>${formatPrice(product.price)}</td>
      <td><button type="button" class="button button-dark" data-add-to-cart="${product.id}">Add to cart</button></td>
      <td>${createRemoveButton("data-remove-from-wishlist", product)}</td>
    </tr>
  `;
}

function renderWishlistTable() {
  const ids = getWishlist();

  wishlistBody.innerHTML = ids.length
    ? ids.map(createWishlistRow).join("")
    : '<tr><td class="table-empty" colspan="7">Your wishlist is empty.</td></tr>';
}

document.addEventListener("wishlist:change", renderWishlistTable);
renderWishlistTable();
