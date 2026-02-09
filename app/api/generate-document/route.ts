import { convertHtmlToDocx } from "@/lib/docx-converter";
import { NextResponse } from "next/server";
import puppeteer from "puppeteer";

export async function POST(request: Request) {
  try {
    const { html, format } = await request.json();

    if (format === "pdf") {
      const browser = await puppeteer.launch({ headless: true });
      const page = await browser.newPage();

      // Set the viewport to A4 size
      await page.setViewport({
        width: 794, // A4 width in pixels at 96 DPI
        height: 1123, // A4 height in pixels at 96 DPI
        deviceScaleFactor: 2,
      });

      // Set the content with proper styling
      await page.setContent(html, { waitUntil: "networkidle0" });

      // Add custom fonts and styles
      await page.addStyleTag({
        content: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          body {
            font-family: 'Inter', sans-serif;
            margin: 0;
            padding: 0;
          }
        `,
      });

      // Generate PDF with proper settings
      const pdf = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: {
          top: "0.4in",
          right: "0.4in",
          bottom: "0.4in",
          left: "0.4in",
        },
        preferCSSPageSize: true,
      });

      await browser.close();

      // Convert to base64
      const base64 = pdf.toString();
      return NextResponse.json({ base64 });
    } else if (format === "docx") {
      const base64 = await convertHtmlToDocx(html);
      return NextResponse.json({ base64 });
    }

    throw new Error("Unsupported format");
  } catch (error) {
    console.error("Document generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate document" },
      { status: 500 },
    );
  }
}
