"use client";

import { AdditionalForm } from "@/app/builder/additional-form";
import { EducationForm } from "@/app/builder/education-form";
import { ExperienceForm } from "@/app/builder/experience-form";
import { PersonalInfoForm } from "@/app/builder/personal-info-form";
import { Preview } from "@/app/builder/preview";
import { SkillsForm } from "@/app/builder/skills-form";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useResumeStore } from "@/store/useResumeStore";
import { AnimatePresence, motion } from "framer-motion";

const steps = [
  { title: "Personal Info", component: PersonalInfoForm },
  { title: "Education", component: EducationForm },
  { title: "Experience", component: ExperienceForm },
  { title: "Skills", component: SkillsForm },
  { title: "Additional", component: AdditionalForm },
  { title: "Preview", component: Preview },
];

export default function BuilderPage() {
  const { currentStep, setCurrentStep } = useResumeStore();

  const CurrentStepComponent = steps[currentStep].component;

  const progress = ((currentStep + 1) / steps.length) * 100;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="h-full">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">
              {steps[currentStep].title}
            </h1>
            <Progress value={progress} className="h-2" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentStepComponent />
            </motion.div>
          </AnimatePresence>

          <div
            className={cn("mt-8 flex justify-between", {
              hidden: isLastStep,
            })}
          >
            <Button
              variant="outline"
              onClick={() => setCurrentStep(currentStep - 1)}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            <Button onClick={() => setCurrentStep(currentStep + 1)}>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
