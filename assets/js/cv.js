// Render the same PDF as the download, including in browsers without a PDF viewer.
const preview = document.querySelector(".cv-preview");
const pdfUrl = document.querySelector(".cv-actions a[download]").href;
const library = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/legacy/build/";

async function renderCV() {
  const pdfjs = await import(library + "pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = library + "pdf.worker.min.mjs";
  const pdf = await pdfjs.getDocument(pdfUrl).promise;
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
  await pdf.destroy();
}

preview.textContent = "Loading CV…";
renderCV().catch(() => {
  const viewer = document.createElement("object");
  viewer.data = pdfUrl;
  viewer.type = "application/pdf";
  viewer.setAttribute("aria-label", "CV preview");
  viewer.textContent = "Open the PDF using the link above.";
  preview.replaceChildren(viewer);
});
