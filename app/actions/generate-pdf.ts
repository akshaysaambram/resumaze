"use server";

export async function generatePDF(
  html: string,
  format: "pdf" | "docx" = "pdf",
) {
  try {
    // Convert the HTML string to a buffer
    const response = await fetch(
      "http://localhost:3000/api/generate-document",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html,
          format,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("Failed to generate document");
    }

    const data = await response.json();
    return data.base64;
  } catch (error) {
    console.error("Document Generation Error:", error);
    throw new Error("Failed to generate document. Please try again.");
  }
}
