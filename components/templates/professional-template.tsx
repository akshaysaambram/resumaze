import type { ResumeData } from "@/store/useResumeStore";

export function ProfessionalTemplate({ data }: Readonly<{ data: ResumeData }>) {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-1 bg-muted p-6 rounded-lg space-y-6">
          <header className="space-y-2">
            <h1 className="text-xl font-bold">
              {data.personalInfo.firstName}
              <br />
              {data.personalInfo.lastName}
            </h1>
            <div className="text-sm space-y-1">
              <p>{data.personalInfo.email}</p>
              <p>{data.personalInfo.phone}</p>
              <p>{data.personalInfo.address}</p>
              <p>
                {data.personalInfo.city}, {data.personalInfo.country}
              </p>
            </div>
          </header>

          <section>
            <h2 className="font-semibold mb-2">Skills</h2>
            <div className="space-y-2">
              {data.skills.map((skill, index) => (
                <div key={index} className="text-sm">
                  {skill.name}
                </div>
              ))}
            </div>
          </section>

          {data.hobbies.length > 0 && (
            <section>
              <h2 className="font-semibold mb-2">Interests</h2>
              <div className="space-y-1 text-sm">
                {data.hobbies.map((hobby, index) => (
                  <div key={index}>{hobby}</div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-2 space-y-6">
          <section>
            <h2 className="text-xl font-semibold border-b-2 border-primary pb-2 mb-4">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {data.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{exp.position}</h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </p>
                  </div>
                  <p className="mt-2 text-sm">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold border-b-2 border-primary pb-2 mb-4">
              Education
            </h2>
            <div className="space-y-4">
              {data.education.map((edu, index) => (
                <div key={index} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{edu.school}</h3>
                    <p className="text-muted-foreground">
                      {edu.degree} in {edu.fieldOfStudy}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {data.achievements.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold border-b-2 border-primary pb-2 mb-4">
                Achievements
              </h2>
              <ul className="list-disc list-inside space-y-2">
                {data.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
