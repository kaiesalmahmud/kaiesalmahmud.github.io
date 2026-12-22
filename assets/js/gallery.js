// Opens photos and videos in a viewer, and filters the gallery.
// Without JavaScript the links still open the photo or the YouTube page.
(() => {
  const filters = document.querySelector(".filters");
  if (filters) {
    const buttons = filters.querySelectorAll("[data-filter]");
    const tiles = document.querySelectorAll(".tile");
    const count = document.getElementById("gallery-count");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.filter;
        buttons.forEach((item) => item.setAttribute("aria-pressed", item === button));
        let visible = 0;
        tiles.forEach((tile) => {
          tile.hidden = category !== "all" && tile.dataset.category !== category;
          if (!tile.hidden) visible++;
        });
        count.textContent = `${button.textContent}, ${visible} ${visible === 1 ? "item" : "items"} shown.`;
      });
    });
    filters.hidden = false;
  }

  const dialog = document.querySelector(".lightbox");
  if (!dialog || !dialog.showModal) return;
  const stage = dialog.querySelector(".lb-stage");
  const caption = dialog.querySelector(".lb-caption");
  let links = [], index = 0;

  function show(i) {
    index = (i + links.length) % links.length;
    const link = links[index];
    const el = document.createElement(link.dataset.embed ? "iframe" : "img");
    el.src = link.dataset.embed || link.href;
    if (link.dataset.embed) {
      el.title = link.dataset.caption;
      el.allow = "encrypted-media; picture-in-picture; fullscreen";
      el.referrerPolicy = "strict-origin-when-cross-origin";
    } else {
      el.alt = link.querySelector("img").alt;
    }
    stage.replaceChildren(el);
    caption.textContent = link.dataset.caption;
    dialog.querySelectorAll('[data-lb="prev"], [data-lb="next"]').forEach((b) => { b.hidden = links.length < 2; });
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest(".tile-open");
    if (link && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      links = [...document.querySelectorAll(".tile:not([hidden]) .tile-open")];
      dialog.showModal();
      show(links.indexOf(link));
    }
  });
  dialog.addEventListener("click", (e) => {
    const action = e.target.dataset.lb;
    if (action === "prev") show(index - 1);
    else if (action === "next") show(index + 1);
    else if (action === "close" || e.target === dialog || e.target === stage) dialog.close();
  });
  dialog.addEventListener("close", () => stage.replaceChildren());
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
