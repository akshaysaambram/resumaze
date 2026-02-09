import { BaseTemplate, Section } from "@/components/templates/base-template";
import type { ResumeData } from "@/store/useResumeStore";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

export function CreativeTemplate({ data }: Readonly<{ data: ResumeData }>) {
  return (
    <BaseTemplate data={data} className="font-sans">
      <div className="h-32 bg-linear-to-r from-purple-500 to-pink-500" />

      <div className="px-8 -mt-16">
        <header className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 shrink-0" />
            <div className="flex-1">
              <h1 className="text-3xl font-bold">
                {data.personalInfo.firstName} {data.personalInfo.lastName}
              </h1>
              <p className="text-lg text-gray-600 mt-1">
                Creative Professional
              </p>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="size-4" />
                  <span>{data.personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="size-4" />
                  <span>{data.personalInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="size-4" />
                  <span>
                    {data.personalInfo.city}, {data.personalInfo.country}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Globe className="size-4" />
                  <span>portfolio.design</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 space-y-6">
            <Section title="Experience">
              {data.experience.map((exp, index) => (
                <div key={index} className="relative pl-6 pb-6 last:pb-0">
                  <div className="absolute left-0 top-1.5 size-2 rounded-full bg-purple-500" />
                  {index !== data.experience.length - 1 && (
                    <div className="absolute left-0.75 top-4 bottom-0 w-0.5 bg-gray-200" />
                  )}
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-purple-700">
                          {exp.position}
                        </h3>
                        <p className="text-gray-600">{exp.company}</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </p>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-gray-700">{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </Section>

            <Section title="Projects">
              <div className="grid grid-cols-2 gap-4">
                {["Project 1", "Project 2", "Project 3", "Project 4"].map(
                  (project, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg bg-gray-50 space-y-2"
                    >
                      <h3 className="font-semibold text-purple-700">
                        Project Name
                      </h3>
                      <p className="text-sm text-gray-700">
                        Brief description of the project showcasing your
                        creative skills and achievements.
                      </p>
                    </div>
                  ),
                )}
              </div>
            </Section>
          </div>

          <div className="space-y-6">
            <Section title="Skills">
              {data.skills.map((skill, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{skill.name}</span>
                    <span className="text-gray-500">
                      {skill.level ? `${skill.level}/5` : ""}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-purple-500 to-pink-500 rounded-full"
                      style={{ width: `${(skill.level || 3) * 20}%` }}
                    />
                  </div>
                </div>
              ))}
            </Section>

            <Section title="Education">
              {data.education.map((edu, index) => (
                <div key={index} className="space-y-1">
                  <h3 className="font-semibold text-purple-700">
                    {edu.school}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {edu.degree} in {edu.fieldOfStudy}
                  </p>
                  <p className="text-sm text-gray-500">
                    {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                  </p>
                </div>
              ))}
            </Section>

            {data.achievements.length > 0 && (
              <Section title="Achievements">
                <ul className="list-none space-y-2">
                  {data.achievements.map((achievement, index) => (
                    <li
                      key={index}
                      className="text-sm text-gray-700 pl-4 border-l-2 border-purple-500"
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </div>
        </div>
      </div>
    </BaseTemplate>
  );
}
