const viewer = document.querySelector("#drawing-viewer");

if (viewer) {
  const viewerImage = viewer.querySelector("img");
  const closeButton = viewer.querySelector(".drawing-viewer-close");

  document.querySelectorAll(".drawings-zoom").forEach((button) => {
    button.addEventListener("click", () => {
      viewerImage.src = button.dataset.src;
      viewerImage.alt = button.dataset.alt;
      viewer.showModal();
    });
  });

  closeButton.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
