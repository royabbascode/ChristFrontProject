function preventContactSubmit() {
  const form = document.querySelector("#contact-form");
  form.addEventListener("submit", (event) => event.preventDefault());
}

function setMapExpanded(isExpanded) {
  const button = document.querySelector(".map-fullscreen");

  document.querySelector(".map-wrapper").classList.toggle("expanded", isExpanded);
  document.body.classList.toggle("map-open", isExpanded);
  button.setAttribute("aria-label", isExpanded ? "Close full screen map" : "Full screen map");
  button.querySelector("i").className = isExpanded ? "fa fa-compress" : "fa fa-arrows-alt";
}

function initMapFullscreen() {
  const wrapper = document.querySelector(".map-wrapper");

  document.querySelector(".map-fullscreen").addEventListener("click", () => {
    setMapExpanded(!wrapper.classList.contains("expanded"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMapExpanded(false);
  });
}

preventContactSubmit();
initMapFullscreen();
