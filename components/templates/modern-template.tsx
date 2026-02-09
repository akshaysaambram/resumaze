import type { ResumeData } from "@/store/useResumeStore";

export function ModernTemplate({ data }: Readonly<{ data: ResumeData }>) {
  return (
    <div className="p-8 max-w-198.5 mx-auto space-y-6 bg-white text-black">
      <header className="text-center space-y-4 border-b pb-6">
        <h1 className="text-4xl font-bold tracking-tight">
          {data.personalInfo.firstName} {data.personalInfo.lastName}
        </h1>
        <div className="text-gray-600">
          <p>
            {data.personalInfo.email} • {data.personalInfo.phone}
          </p>
          <p>
            {data.personalInfo.address}, {data.personalInfo.city},{" "}
            {data.personalInfo.country}
          </p>
        </div>
      </header>

      {data.experience.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">
            Experience
          </h2>
          <div className="space-y-6">
            {data.experience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{exp.position}</h3>
                    <p className="text-gray-600">{exp.company}</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </p>
                </div>
                <p className="mt-2 text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">
            Education
          </h2>
          <div className="space-y-4">
            {data.education.map((edu, index) => (
              <div key={index} className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{edu.school}</h3>
                  <p className="text-gray-600">
                    {edu.degree} in {edu.fieldOfStudy}
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.skills.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-100 px-3 py-1 rounded-full text-sm"
              >
                {skill.name}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.achievements.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">
            Achievements
          </h2>
          <ul className="list-disc list-inside space-y-2">
            {data.achievements.map((achievement, index) => (
              <li key={index}>{achievement}</li>
            ))}
          </ul>
        </section>
      )}

      {data.hobbies.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">
            Hobbies & Interests
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.hobbies.map((hobby, index) => (
              <div
                key={index}
                className="bg-gray-100 px-3 py-1 rounded-full text-sm"
              >
                {hobby}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
