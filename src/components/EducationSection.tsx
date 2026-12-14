import { GraduationCap } from 'lucide-react';
import { EducationEntry } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationEntry[];
  onOpenImporter: () => void;
}

export function EducationSection({ education, onOpenImporter }: EducationSectionProps) {
  return (
    <section id="education" className="no-print bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-sm font-semibold text-[#1D4ED8]">03. My Education</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
            Academic Background
          </h2>
        </div>

        {education.length > 0 ? (
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {education.map((entry) => (
              <article
                key={entry.id}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-sm font-medium tabular-nums text-[#1D4ED8]">
                    {entry.duration || 'Academic Record'}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0A1628]">
                    {entry.collegeName || 'Institution Name'}
                  </h3>
                </div>

                <div className="md:col-span-8">
                  <p className="text-base font-semibold text-slate-900">
                    {entry.courseAndDepartment || 'Course & Department'}
                  </p>
                  {entry.academicDetails && (
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                      {entry.academicDetails}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A1628] text-white">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0A1628]">
                  No education records imported yet
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Import your resume to display your college name, course, department, and academic details.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenImporter}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0A1628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#152B4F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Education
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
