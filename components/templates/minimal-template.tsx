import type { ResumeData } from "@/store/useResumeStore";

export function MinimalTemplate({ data }: Readonly<{ data: ResumeData }>) {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold">
          {data.personalInfo.firstName} {data.personalInfo.lastName}
        </h1>
        <div className="mt-2 text-sm text-muted-foreground space-y-1">
          <p>
            {data.personalInfo.email} • {data.personalInfo.phone}
          </p>
          <p>
            {data.personalInfo.address}, {data.personalInfo.city},{" "}
            {data.personalInfo.country}
          </p>
        </div>
      </header>

      <section>
        <h2 className="text-lg font-semibold text-primary mb-4">
          Professional Experience
        </h2>
        <div className="space-y-6">
          {data.experience.map((exp, index) => (
            <div key={index} className="border-l-2 border-muted pl-4">
              <h3 className="font-medium">{exp.position}</h3>
              <p className="text-sm text-muted-foreground">{exp.company}</p>
              <p className="text-sm text-muted-foreground">
                {exp.startDate} - {exp.current ? "Present" : exp.endDate}
              </p>
              <p className="mt-2 text-sm">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-primary mb-4">Education</h2>
        <div className="space-y-4">
          {data.education.map((edu, index) => (
            <div key={index} className="border-l-2 border-muted pl-4">
              <h3 className="font-medium">{edu.school}</h3>
              <p className="text-sm text-muted-foreground">
                {edu.degree} in {edu.fieldOfStudy}
              </p>
              <p className="text-sm text-muted-foreground">
                {edu.startDate} - {edu.current ? "Present" : edu.endDate}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section>
          <h2 className="text-lg font-semibold text-primary mb-4">Skills</h2>
          <div className="space-y-2">
            {data.skills.map((skill, index) => (
              <div key={index} className="text-sm">
                {skill.name}
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-8">
          {data.achievements.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-primary mb-4">
                Achievements
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm">
                {data.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </section>
          )}

          {data.hobbies.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-primary mb-4">
                Interests
              </h2>
              <div className="space-y-1 text-sm">
                {data.hobbies.map((hobby, index) => (
                  <div key={index}>{hobby}</div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
