import { Award } from 'lucide-react';
import { CertificationEntry } from '../types/portfolio';

interface CertificationsSectionProps {
  certifications: CertificationEntry[];
  onOpenImporter: () => void;
}

export function CertificationsSection({
  certifications,
  onOpenImporter,
}: CertificationsSectionProps) {
  return (
    <section id="certifications" className="no-print bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-sm font-semibold text-[#1D4ED8]">05. Certifications</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
            Courses, Certificates &amp; Achievements
          </h2>
        </div>

        {certifications.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-slate-500">
                    <span>{cert.issuer || 'Course / Achievement'}</span>
                    {cert.date && (
                      <span className="font-mono font-medium tabular-nums text-[#1D4ED8]">
                        {cert.date}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0A1628]">
                    {cert.title}
                  </h3>
                  {cert.details && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {cert.details}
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
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0A1628]">
                  No certifications imported yet
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Import your resume to display completed courses, certificates, and achievements.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenImporter}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0A1628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#152B4F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Certifications
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
