"use client";

import { Footer } from "@/components/footer";
import { MinimalTemplate } from "@/components/templates/minimal-template";
import { ModernTemplate } from "@/components/templates/modern-template";
import { ProfessionalTemplate } from "@/components/templates/professional-template";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ResumeData } from "@/store/useResumeStore";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const sampleData: ResumeData = {
  personalInfo: {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "(555) 123-4567",
    address: "123 Main St",
    city: "New York",
    country: "USA",
  },
  education: [
    {
      school: "University of Technology",
      degree: "Bachelor's",
      fieldOfStudy: "Computer Science",
      startDate: "2018-09",
      endDate: "2022-05",
      current: false,
    },
  ],
  experience: [
    {
      company: "Tech Solutions Inc.",
      position: "Software Engineer",
      location: "New York, USA",
      startDate: "2022-06",
      endDate: "",
      current: true,
      description: "Developed and maintained web applications using React and Node.js",
    },
  ],
  skills: [
    { name: "JavaScript", level: 5 },
    { name: "React", level: 4 },
    { name: "Node.js", level: 4 },
  ],
  achievements: [
    "Led a team of 5 developers in a successful project delivery",
    "Reduced application load time by 40%",
  ],
  hobbies: ["Programming", "Reading", "Photography"],
  selectedTemplate: "tech"
};

const templates = [
  {
    id: "modern",
    name: "Modern Resume",
    description: "Clean and professional design with a modern touch",
    category: "Professional",
    industry: "Technology",
    component: ModernTemplate,
  },
  {
    id: "minimal",
    name: "Minimal Resume",
    description: "Simple and elegant design that focuses on content",
    category: "Simple",
    industry: "Creative",
    component: MinimalTemplate,
  },
  {
    id: "professional",
    name: "Professional Resume",
    description: "Traditional layout perfect for corporate positions",
    category: "Professional",
    industry: "Business",
    component: ProfessionalTemplate,
  },
];

const categories = ["All", "Professional", "Simple", "Creative"];
const industries = [
  "All",
  "Technology",
  "Business",
  "Creative",
  "Healthcare",
  "Education",
];

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || template.category === selectedCategory;
    const matchesIndustry =
      selectedIndustry === "All" || template.industry === selectedIndustry;
    return matchesSearch && matchesCategory && matchesIndustry;
  });

  return (
    <div className="h-full flex flex-col">
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Resume Templates</h1>
            <p className="text-muted-foreground text-lg">
              Choose from our collection of professional resume templates
            </p>
          </div>

          <div className="mb-8 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
                <Input
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-full sm:w-45">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={selectedIndustry}
                onValueChange={setSelectedIndustry}
              >
                <SelectTrigger className="w-full sm:w-45">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden px-4">
                  <div className="border rounded-lg overflow-hidden mb-4">
                    <div className="transform scale-[0.6] origin-top-left h-125 w-[167%]">
                      <template.component data={sampleData} />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {template.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {template.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <div className="text-xs bg-muted px-2 py-1 rounded">
                        {template.category}
                      </div>
                      <div className="text-xs bg-muted px-2 py-1 rounded">
                        {template.industry}
                      </div>
                    </div>
                    <Link href={`/builder?template=${template.id}`}>
                      <Button>Use Template</Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No templates found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
