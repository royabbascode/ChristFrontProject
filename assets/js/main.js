// One delegated listener, so links added later by JS are covered too
function disableInactiveLinks() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-inactive-link]")) {
      event.preventDefault();
    }
  });
}

disableInactiveLinks();
