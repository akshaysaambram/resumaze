import { BaseTemplate, Section } from "@/components/templates/base-template";
import type { ResumeData } from "@/store/useResumeStore";
import { Github, Globe, Linkedin, Mail, Phone } from "lucide-react";

export function TechTemplate({ data }: Readonly<{ data: ResumeData }>) {
  return (
    <BaseTemplate
      data={data}
      className="grid grid-cols-[2fr_1fr] gap-8 p-8 font-sans"
    >
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">
            {data.personalInfo.firstName} {data.personalInfo.lastName}
          </h1>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
            {data.personalInfo.email && (
              <div className="flex items-center gap-1">
                <Mail className="size-4" />
                <span>{data.personalInfo.email}</span>
              </div>
            )}
            {data.personalInfo.phone && (
              <div className="flex items-center gap-1">
                <Phone className="size-4" />
                <span>{data.personalInfo.phone}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Globe className="size-4" />
              <span>portfolio.dev</span>
            </div>
            <div className="flex items-center gap-1">
              <Github className="size-4" />
              <span>github.com/username</span>
            </div>
            <div className="flex items-center gap-1">
              <Linkedin className="size-4" />
              <span>linkedin.com/in/username</span>
            </div>
          </div>
        </header>

        <Section title="Experience">
          {data.experience.map((exp, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{exp.position}</h3>
                  <p className="text-gray-600">{exp.company}</p>
                </div>
                <p className="text-sm text-gray-600 whitespace-nowrap">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </p>
              </div>
              {exp.description && (
                <p className="text-sm text-gray-700">{exp.description}</p>
              )}
            </div>
          ))}
        </Section>

        <Section title="Projects">
          <div className="grid grid-cols-1 gap-4">
            {["Project 1", "Project 2"].map((project, index) => (
              <div key={index} className="space-y-2">
                <h3 className="font-medium">Project Name</h3>
                <p className="text-sm text-gray-700">
                  Brief description of the project and your role in it.
                  Technologies used and outcomes achieved.
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <div className="space-y-6">
        <Section title="Skills">
          <div className="space-y-4">
            {[
              { category: "Languages", skills: data.skills.slice(0, 3) },
              { category: "Frameworks", skills: data.skills.slice(3, 6) },
              { category: "Tools", skills: data.skills.slice(6, 9) },
            ].map((group, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-sm font-medium text-gray-600">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="bg-gray-100 px-2 py-1 rounded text-sm"
                    >
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Education">
          {data.education.map((edu, index) => (
            <div key={index} className="space-y-1">
              <h3 className="font-medium">{edu.school}</h3>
              <p className="text-sm text-gray-600">
                {edu.degree} in {edu.fieldOfStudy}
              </p>
              <p className="text-sm text-gray-600">
                {edu.startDate} - {edu.current ? "Present" : edu.endDate}
              </p>
            </div>
          ))}
        </Section>

        {data.certifications?.length && (
          <Section title="Certifications">
            <ul className="list-disc list-inside space-y-2 text-sm">
              {data.certifications?.map((cert, index) => (
                <li key={index}>{cert}</li>
              ))}
            </ul>
          </Section>
        )}

        {data.achievements.length > 0 && (
          <Section title="Achievements">
            <ul className="list-disc list-inside space-y-2 text-sm">
              {data.achievements.map((achievement, index) => (
                <li key={index}>{achievement}</li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </BaseTemplate>
  );
}
