import { extractText, getDocumentProxy } from "unpdf";

export async function extractTextFromPdf(file: File | undefined): Promise<string> 
{
  if(file)
  {
    const pdfBytes = await file.arrayBuffer();
    const pdfDocument = await getDocumentProxy(new Uint8Array(pdfBytes));
    const { text: extractedText } = await extractText(pdfDocument, { mergePages: true });
    return extractedText;
  }
  return "";
}

export function cleanWhitespaceFromPdf(text: string): string {
  return text
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function processUploadedPdf(file: File | undefined): Promise<string> 
{
  const text = await extractTextFromPdf(file);

  const whitespaceCleaned = cleanWhitespaceFromPdf(text);

  return whitespaceCleaned;
}
