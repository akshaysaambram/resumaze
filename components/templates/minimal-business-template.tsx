import { BaseTemplate, Section } from "@/components/templates/base-template";
import type { ResumeData } from "@/store/useResumeStore";

export function MinimalBusinessTemplate({
  data,
}: Readonly<{ data: ResumeData }>) {
  return (
    <BaseTemplate data={data} className="p-8 font-serif">
      <header className="text-center mb-8 space-y-4">
        <h1 className="text-3xl font-bold tracking-wide">
          {data.personalInfo.firstName} {data.personalInfo.lastName}
        </h1>
        <div className="text-sm text-gray-600 space-y-1">
          <p>
            {data.personalInfo.email} • {data.personalInfo.phone}
          </p>
          <p>
            {data.personalInfo.address}, {data.personalInfo.city},{" "}
            {data.personalInfo.country}
          </p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto space-y-6">
        <Section title="Professional Summary">
          <p className="text-gray-700">
            Experienced professional with a proven track record in business
            development and strategic planning. Skilled in leading
            cross-functional teams and delivering results in fast-paced
            environments.
          </p>
        </Section>

        <Section title="Experience">
          {data.experience.map((exp, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{exp.position}</h3>
                  <p className="text-gray-600 italic">{exp.company}</p>
                </div>
                <p className="text-sm text-gray-600">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </p>
              </div>
              {exp.description && (
                <p className="text-sm text-gray-700 pl-4 border-l-2 border-gray-200">
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </Section>

        <div className="grid grid-cols-2 gap-6">
          <Section title="Education">
            {data.education.map((edu, index) => (
              <div key={index} className="space-y-1">
                <h3 className="font-semibold">{edu.school}</h3>
                <p className="text-sm text-gray-600">
                  {edu.degree} in {edu.fieldOfStudy}
                </p>
                <p className="text-sm text-gray-600">
                  {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                </p>
              </div>
            ))}
          </Section>

          <Section title="Skills">
            <div className="grid grid-cols-2 gap-4">
              {data.skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-gray-400 rounded-full" />
                  <span className="text-sm">{skill.name}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {data.achievements.length > 0 && (
          <Section title="Key Achievements">
            <div className="grid grid-cols-2 gap-4">
              {data.achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-gray-400 rounded-full mt-2" />
                  <span className="text-sm text-gray-700">{achievement}</span>
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>
    </BaseTemplate>
  );
}
