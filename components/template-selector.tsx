"use client";

import { Card } from "@/components/ui/card";
import { useResumeStore } from "@/store/useResumeStore";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { CreativeTemplate } from "./templates/creative-template";
import { MinimalBusinessTemplate } from "./templates/minimal-business-template";
import { TechTemplate } from "./templates/tech-template";

const templates = [
  {
    id: "tech",
    name: "Tech Professional",
    description: "Perfect for software developers and IT professionals",
    component: TechTemplate,
    industry: "Technology",
  },
  {
    id: "minimal-business",
    name: "Minimal Business",
    description: "Clean and professional for corporate roles",
    component: MinimalBusinessTemplate,
    industry: "Business",
  },
  {
    id: "creative",
    name: "Creative Portfolio",
    description: "Stand out with a modern creative design",
    component: CreativeTemplate,
    industry: "Creative",
  },
];

export function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useResumeStore();
  const resumeData = useResumeStore();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`relative cursor-pointer transition-all ${
              selectedTemplate === template.id
                ? "ring-2 ring-primary"
                : "hover:ring-2 hover:ring-primary/50"
            }`}
            // onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="p-4">
              {selectedTemplate === template.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2"
                >
                  <div className="bg-primary text-primary-foreground p-1 rounded-full">
                    <Check className="size-4" />
                  </div>
                </motion.div>
              )}
              <div className="space-y-2">
                <h3 className="font-medium">{template.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {template.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Industry: {template.industry}
                </div>
              </div>
              <div className="mt-4 border rounded-lg overflow-hidden">
                <div className="transform scale-[0.6] origin-top-left h-125 w-[167%]">
                  <template.component data={resumeData} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
