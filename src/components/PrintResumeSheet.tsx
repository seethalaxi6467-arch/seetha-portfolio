import { PortfolioData } from '../types/portfolio';

interface PrintResumeSheetProps {
  data: PortfolioData;
}

export function PrintResumeSheet({ data }: PrintResumeSheetProps) {
  const skillRows = [
    { label: 'Programming Languages', items: data.skills.programmingLanguages },
    { label: 'Technical Skills', items: data.skills.technicalSkills },
    { label: 'Computer Skills', items: data.skills.computerSkills },
    { label: 'AI Tools Knowledge', items: data.skills.aiTools },
  ].filter((row) => row.items.length > 0);

  return (
    <div className="hidden print:block mx-auto max-w-3xl bg-white p-8 text-slate-900">
      <header className="border-b-2 border-[#0A1628] pb-4">
        <h1 className="font-display text-3xl font-bold text-[#0A1628]">
          {data.fullName || 'Resume'}
        </h1>
        {data.headline && (
          <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">{data.headline}</p>
        )}
        <p className="mt-2 text-xs text-slate-600">
          {[data.contact.email, data.contact.linkedin, data.contact.github]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </header>

      {data.careerObjective && (
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#0A1628]">
            Career Objective
          </h2>
          <p className="mt-2 text-sm leading-relaxed">{data.careerObjective}</p>
        </section>
      )}

      {skillRows.length > 0 && (
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#0A1628]">
            Skills
          </h2>
          <div className="mt-2 space-y-1 text-sm">
            {skillRows.map((row) => (
              <p key={row.label}>
                <strong className="font-semibold text-[#0A1628]">{row.label}: </strong>
                <span>{row.items.join(', ')}</span>
              </p>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#0A1628]">
            Education
          </h2>
          <div className="mt-2 space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between text-sm font-semibold text-[#0A1628]">
                  <span>{edu.collegeName}</span>
                  <span className="font-mono text-xs tabular-nums">{edu.duration}</span>
                </div>
                <p className="text-xs font-medium text-slate-700">{edu.courseAndDepartment}</p>
                {edu.academicDetails && (
                  <p className="mt-0.5 text-xs text-slate-600">{edu.academicDetails}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#0A1628]">
            Projects
          </h2>
          <div className="mt-2 space-y-3">
            {data.projects.map((proj) => (
              <div key={proj.id}>
                <p className="text-sm font-semibold text-[#0A1628]">{proj.title}</p>
                {proj.technologies.length > 0 && (
                  <p className="text-xs text-[#1D4ED8]">{proj.technologies.join(' · ')}</p>
                )}
                {proj.description && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.certifications.length > 0 && (
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#0A1628]">
            Certifications &amp; Achievements
          </h2>
          <div className="mt-2 space-y-1.5 text-xs">
            {data.certifications.map((cert) => (
              <p key={cert.id}>
                <strong className="font-semibold text-[#0A1628]">{cert.title}</strong>
                {(cert.issuer || cert.date) && (
                  <span className="text-slate-600">
                    {' — '}
                    {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                  </span>
                )}
              </p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
