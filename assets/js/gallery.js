// Opens photos and videos in a viewer, and filters the gallery.
// Without JavaScript the links still open the photo or the YouTube page.
(() => {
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
    const filter = e.target.closest("[data-filter]");
    if (filter) {
      document.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === filter));
      document.querySelectorAll(".tile").forEach((t) => {
        t.hidden = filter.dataset.filter !== "all" && t.dataset.category !== filter.dataset.filter;
      });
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
