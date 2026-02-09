import { z } from "zod";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  links: z
    .array(
      z.object({
        label: z.string(),
        url: z.string().url("Invalid URL"),
      }),
    )
    .optional(),
});

export const educationSchema = z.object({
  school: z.string().min(1, "School name is required"),
  degree: z.string().min(1, "Degree is required"),
  fieldOfStudy: z.string().min(1, "Field of study is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  current: z.boolean().optional(),
  description: z.string().optional(),
  gpa: z.string().optional(),
});

export const experienceSchema = z.object({
  company: z.string().min(1, "Company name is required"),
  position: z.string().min(1, "Position is required"),
  location: z.string().optional(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  current: z.boolean().optional(),
  description: z.string().optional(),
  highlights: z.array(z.string()).optional(),
});

export const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  level: z.number().min(1).max(5).optional(),
  category: z.string().optional(),
});

export const projectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  description: z.string().optional(),
  url: z.string().url("Invalid URL").optional(),
  technologies: z.array(z.string()).optional(),
  highlights: z.array(z.string()).optional(),
});

export const resumeSchema = z.object({
  personalInfo: personalInfoSchema,
  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
  skills: z.array(skillSchema),
  projects: z.array(projectSchema).optional(),
  achievements: z.array(z.string()),
  hobbies: z.array(z.string()),
  certifications: z.array(z.string()).optional(),
  languages: z
    .array(
      z.object({
        name: z.string(),
        proficiency: z.string(),
      }),
    )
    .optional(),
  selectedTemplate: z
    .enum(["tech", "minimal-business", "creative"])
    .default("tech"),
});

export type ResumeData = z.infer<typeof resumeSchema>;
type PersonalInfo = z.infer<typeof personalInfoSchema>;
type Education = z.infer<typeof educationSchema>;
type Experience = z.infer<typeof experienceSchema>;
type Skill = z.infer<typeof skillSchema>;
type Project = z.infer<typeof projectSchema>;

interface ResumeStore extends ResumeData {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  updatePersonalInfo: (info: PersonalInfo) => void;
  addEducation: (education: Education) => void;
  removeEducation: (index: number) => void;
  updateEducation: (index: number, education: Education) => void;
  addExperience: (experience: Experience) => void;
  removeExperience: (index: number) => void;
  updateExperience: (index: number, experience: Experience) => void;
  addSkill: (skill: Skill) => void;
  removeSkill: (index: number) => void;
  updateSkill: (index: number, skill: Skill) => void;
  addProject: (project: Project) => void;
  removeProject: (index: number) => void;
  updateProject: (index: number, project: Project) => void;
  updateAchievements: (achievements: string[]) => void;
  updateHobbies: (hobbies: string[]) => void;
  updateCertifications: (certifications: string[]) => void;
  updateLanguages: (languages: { name: string; proficiency: string }[]) => void;
  setSelectedTemplate: (
    template: "tech" | "minimal-business" | "creative",
  ) => void;
  resetStore: () => void;
}

const initialState: ResumeData = {
  personalInfo: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    links: [],
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  achievements: [],
  hobbies: [],
  certifications: [],
  languages: [],
  selectedTemplate: "tech",
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      ...initialState,
      currentStep: 0,
      setCurrentStep: (step) => set({ currentStep: step }),
      updatePersonalInfo: (info) => set({ personalInfo: info }),
      addEducation: (education) =>
        set((state) => ({ education: [...state.education, education] })),
      removeEducation: (index) =>
        set((state) => ({
          education: state.education.filter((_, i) => i !== index),
        })),
      updateEducation: (index, education) =>
        set((state) => ({
          education: state.education.map((e, i) =>
            i === index ? education : e,
          ),
        })),
      addExperience: (experience) =>
        set((state) => ({ experience: [...state.experience, experience] })),
      removeExperience: (index) =>
        set((state) => ({
          experience: state.experience.filter((_, i) => i !== index),
        })),
      updateExperience: (index, experience) =>
        set((state) => ({
          experience: state.experience.map((e, i) =>
            i === index ? experience : e,
          ),
        })),
      addSkill: (skill) =>
        set((state) => ({ skills: [...state.skills, skill] })),
      removeSkill: (index) =>
        set((state) => ({
          skills: state.skills.filter((_, i) => i !== index),
        })),
      updateSkill: (index, skill) =>
        set((state) => ({
          skills: state.skills.map((s, i) => (i === index ? skill : s)),
        })),
      addProject: (project) =>
        set((state) => ({ projects: [...(state.projects || []), project] })),
      removeProject: (index) =>
        set((state) => ({
          projects: (state.projects || []).filter((_, i) => i !== index),
        })),
      updateProject: (index, project) =>
        set((state) => ({
          projects: (state.projects || []).map((p, i) =>
            i === index ? project : p,
          ),
        })),
      updateAchievements: (achievements) => set({ achievements }),
      updateHobbies: (hobbies) => set({ hobbies }),
      updateCertifications: (certifications) => set({ certifications }),
      updateLanguages: (languages) => set({ languages }),
      setSelectedTemplate: (template) => set({ selectedTemplate: template }),
      resetStore: () => set(initialState),
    }),
    {
      name: "resume-store",
    },
  ),
);
