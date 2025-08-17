import PDFDocument from "pdfkit";
import getStream from "get-stream";

export async function createMangaPDF(manga) {
  const doc = new PDFDocument({ autoFirstPage: false });
  manga.pages.forEach(page => {
    doc.addPage();
    page.panels.forEach(panel => {
      // TODO: Layout panels grid, draw images and text
      if (panel.imageUrl) {
        // doc.image(panel.imageUrl, ...);
      }
      if (panel.text) {
        doc.text(panel.text, { continued: true });
      }
    });
  });
  doc.end();
  return await getStream.buffer(doc);
}
