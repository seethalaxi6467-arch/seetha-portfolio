import { PortfolioData } from '../types/portfolio';

interface SkillsSectionProps {
  skills: PortfolioData['skills'];
  onOpenImporter: () => void;
}

export function SkillsSection({ skills, onOpenImporter }: SkillsSectionProps) {
  const categories = [
    {
      title: 'Programming Languages',
      subtitle: 'Core languages extracted from your resume',
      items: skills.programmingLanguages,
    },
    {
      title: 'Technical Skills',
      subtitle: 'Frameworks, databases, and engineering concepts',
      items: skills.technicalSkills,
    },
    {
      title: 'Computer Skills',
      subtitle: 'Productivity suites, operating systems, and workflows',
      items: skills.computerSkills,
    },
    {
      title: 'AI Tools Knowledge',
      subtitle: 'Artificial intelligence platforms and modern utilities',
      items: skills.aiTools,
    },
  ];

  return (
    <section id="skills" className="no-print border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#1D4ED8]">02. My Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
              Technical Capabilities &amp; Tools
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Organized across languages, engineering stacks, computing, and AI tools
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl border border-slate-200 bg-white p-7"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                <h3 className="font-display text-xl font-semibold text-[#0A1628]">
                  {cat.title}
                </h3>
                <span className="font-mono text-xs font-medium tabular-nums text-slate-500">
                  {cat.items.length} {cat.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-500">{cat.subtitle}</p>

              {cat.items.length > 0 ? (
                <ul className="mt-5 grid grid-cols-1 gap-y-2.5 gap-x-4 sm:grid-cols-2">
                  {cat.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm font-medium text-slate-800"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-400">
                  <span className="italic">No entries imported yet.</span>
                  <button
                    type="button"
                    onClick={onOpenImporter}
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    Import
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
