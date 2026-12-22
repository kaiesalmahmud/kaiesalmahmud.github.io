// Render the same PDF as the download, including in browsers without a PDF viewer.
const preview = document.querySelector(".cv-preview");
const pdfUrl = document.querySelector(".cv-actions a[download]").href;

async function renderCV() {
  const pdfjs = await import("./pdfjs/pdf.min.js");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("./pdfjs/pdf.worker.min.js", import.meta.url).href;
  const task = pdfjs.getDocument({ url: pdfUrl });
  try {
    await renderPages(await task.promise);
  } finally {
    await task.destroy();
  }
}

async function renderPages(pdf) {
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const width = page.getViewport({ scale: 1 }).width;
    const viewport = page.getViewport({ scale: 1800 / width });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `CV preview, page ${number} of ${pdf.numPages}`);
    await page.render({ canvas, viewport }).promise;
    if (number === 1) preview.replaceChildren(canvas);
    else preview.append(canvas);
    page.cleanup();
  }
}

preview.textContent = "Loading CV…";
renderCV().catch((error) => {
  console.warn("Could not render the CV with PDF.js.", error);
  if (preview.querySelector("canvas")) return;
  const viewer = document.createElement("object");
  viewer.data = pdfUrl;
  viewer.type = "application/pdf";
  viewer.setAttribute("aria-label", "CV preview");
  viewer.textContent = "Open the PDF using the link above.";
  preview.replaceChildren(viewer);
});
