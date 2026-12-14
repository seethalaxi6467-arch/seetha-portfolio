import { FileUp } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface AboutSectionProps {
  data: PortfolioData;
  onOpenImporter: () => void;
}

export function AboutSection({ data, onOpenImporter }: AboutSectionProps) {
  const columns = [
    {
      title: 'Personal Introduction',
      content: data.about.introduction,
      emptyText: 'Your personal introduction from your resume will appear here.',
    },
    {
      title: 'Educational Background',
      content: data.about.educationalBackground,
      emptyText: 'Your degree, department, and institution summary will appear here.',
    },
    {
      title: 'Career Interests',
      content: data.about.careerInterests,
      emptyText: 'Your areas of career focus and professional interests will appear here.',
    },
  ];

  const isAllEmpty = columns.every((col) => !col.content.trim());

  return (
    <section id="about" className="no-print bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#1D4ED8]">01. About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
              Background &amp; Direction
            </h2>
          </div>
          {isAllEmpty && (
            <button
              type="button"
              onClick={onOpenImporter}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileUp className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
              <span>Add Resume Details</span>
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {columns.map((col) => (
            <article
              key={col.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0A1628]">
                  {col.title}
                </h3>
                <p
                  className={`mt-4 text-[15px] leading-relaxed ${
                    col.content.trim() ? 'text-slate-700' : 'text-slate-400 italic'
                  }`}
                >
                  {col.content.trim() || col.emptyText}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
