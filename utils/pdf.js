import { readFile } from 'node:fs/promises';

// Returns the text of a PDF file, whitespace (also line breaks) collapsed to single spaces.
// The backend renders the PDF with WeasyPrint, so the text can't be read from
// the raw bytes; pdfjs-dist (Mozilla's PDF reader) extracts it.
export async function pdfText(path) {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const data = new Uint8Array(await readFile(path));
  const pdf = await getDocument({ data, verbosity: 0 }).promise;

  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const content = await (await pdf.getPage(i)).getTextContent();
    pages.push(content.items.map((item) => item.str).join(' '));
  }
  await pdf.destroy();

  return pages.join(' ').replace(/\s+/g, ' ');
}
