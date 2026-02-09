import { Document, Packer, Paragraph, TextRun } from "docx";
import HTMLParser from "node-html-parser";

export async function convertHtmlToDocx(html: string): Promise<string> {
  const root = HTMLParser.parse(html);
  const sections: Paragraph[] = [];

  // Helper function to create paragraphs
  function createParagraph(element: any): Paragraph {
    const text = element.text.trim();
    const isBold =
      element.tagName.match(/^h[1-6]$/) ||
      element.classNames.includes("font-bold") ||
      element.classNames.includes("font-semibold");

    return new Paragraph({
      children: [
        new TextRun({
          text,
          bold: isBold,
          size: getTextSize(element),
        }),
      ],
      spacing: {
        after: 200,
      },
    });
  }

  // Helper function to determine text size based on element
  function getTextSize(element: any): number {
    if (element.tagName === "h1") return 32;
    if (element.tagName === "h2") return 28;
    if (element.tagName === "h3") return 24;
    if (element.tagName === "h4") return 20;
    return 18;
  }

  // Process elements
  root.querySelectorAll("p, h1, h2, h3, h4, h5, h6").forEach((element) => {
    sections.push(createParagraph(element));
  });

  // Create document
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: sections,
      },
    ],
  });

  // Generate buffer
  const buffer = await Packer.toBuffer(doc);
  return buffer.toString("base64");
}
