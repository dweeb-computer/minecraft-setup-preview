const trigger = document.querySelector(".linking-full-size");
const viewer = document.querySelector(".linking-viewer");

if (trigger && typeof viewer?.showModal === "function") {
  const closeButton = viewer.querySelector(".linking-viewer-close");
  const zoomButton = viewer.querySelector(".linking-viewer-zoom");
  const viewport = viewer.querySelector(".linking-viewer-image");

  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0
      || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    viewer.showModal();
    event.preventDefault();
  });

  closeButton.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });

  function setZoom(zoomed) {
    zoomButton.setAttribute("aria-pressed", String(zoomed));
    viewport.classList.toggle("is-zoomed", zoomed);
    viewport.scrollTop = 0;
    viewport.scrollLeft = 0;
  }

  zoomButton.addEventListener("click", () => {
    setZoom(zoomButton.getAttribute("aria-pressed") === "false");
  });

  viewer.addEventListener("close", () => {
    setZoom(false);
    trigger.focus({ preventScroll: true });
  });
}
