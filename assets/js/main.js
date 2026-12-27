function disableInactiveLinks() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-inactive-link]")) {
      event.preventDefault();
    }
  });
}

disableInactiveLinks();
