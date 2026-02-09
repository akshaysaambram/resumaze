"use client";

import { TemplateSelector } from "@/components/template-selector";
import { CreativeTemplate } from "@/components/templates/creative-template";
import { MinimalBusinessTemplate } from "@/components/templates/minimal-business-template";
import { TechTemplate } from "@/components/templates/tech-template";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useResumeStore } from "@/store/useResumeStore";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { ChevronDown, Download, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const templates = {
  tech: TechTemplate,
  "minimal-business": MinimalBusinessTemplate,
  creative: CreativeTemplate,
} as const;

type DocumentFormat = "pdf" | "docx";

export function Preview() {
  const resumeData = useResumeStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const templateRef = useRef<HTMLDivElement>(null);

  const SelectedTemplate =
    templates[resumeData.selectedTemplate] ||
    templates.tech;

  const handleDownload = async (format: DocumentFormat) => {
    try {
      if (!templateRef.current) {
        throw new Error("Template reference not found");
      }

      setIsGenerating(true);

      if (format === "pdf") {
        // Create a clone of the template element to modify for PDF generation
        const element = templateRef.current.cloneNode(true) as HTMLElement;
        document.body.appendChild(element);
        element.style.width = "794px"; // A4 width at 96 DPI
        element.style.margin = "0";
        element.style.padding = "40px"; // Add padding for margins
        element.style.backgroundColor = "white";

        // Generate canvas
        const canvas = await html2canvas(element, {
          scale: 2, // Higher resolution
          useCORS: true,
          logging: false,
          backgroundColor: "#ffffff",
        });

        // Remove the cloned element
        element.remove();

        // Calculate dimensions
        const imgWidth = 210; // A4 width in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        // Create PDF
        const pdf = new jsPDF({
          orientation: imgHeight > imgWidth ? "portrait" : "landscape",
          unit: "mm",
        });

        // Add image to PDF
        const imgData = canvas.toDataURL("image/jpeg", 1);
        pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);

        // Save PDF
        pdf.save(
          `${resumeData.personalInfo.firstName}-${resumeData.personalInfo.lastName}-Resume.pdf`,
        );
        toast.success("Resume downloaded successfully as PDF!");
      } else {
        toast.error("DOCX format is currently under development");
        return;
      }
    } catch (error) {
      console.error("Error generating document:", error);
      toast.error("Failed to generate document. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Choose a Template</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="lg" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="mr-2 size-4" />
                  Download
                  <ChevronDown className="ml-2 size-4" />
                </>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => handleDownload("pdf")}>
              Download as PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleDownload("docx")}>
              Download as DOCX
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <TemplateSelector />

      <motion.div
        key={resumeData.selectedTemplate}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden bg-white">
          <div ref={templateRef}>
            <SelectedTemplate data={resumeData} />
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
