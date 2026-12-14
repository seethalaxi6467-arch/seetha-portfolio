import { ArrowRight, Download, FileUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PortfolioData } from '../types/portfolio';

interface HeroSectionProps {
  data: PortfolioData;
  hasResume: boolean;
  onOpenImporter: () => void;
  onDownloadResume: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/portfolio_hero_workspace_1797225132439.jpg';

export function HeroSection({
  data,
  hasResume,
  onOpenImporter,
  onDownloadResume,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const totalSkillsCount =
    data.skills.programmingLanguages.length +
    data.skills.technicalSkills.length +
    data.skills.computerSkills.length +
    data.skills.aiTools.length;

  const summaryItems = [
    { label: 'Education Records', value: String(data.education.length) },
    { label: 'Skills Listed', value: String(totalSkillsCount) },
    { label: 'Projects Completed', value: String(data.projects.length) },
    { label: 'Certifications', value: String(data.certifications.length) },
  ];

  return (
    <section id="home" className="no-print bg-[#0A1628] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium tracking-wide text-[#93C5FD]">
                {data.headline || 'Personal Portfolio & Resume Showcase'}
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {data.fullName || 'Welcome to My Portfolio'}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {data.careerObjective
                  ? data.careerObjective
                  : 'Upload or paste your resume to populate your name, career objective, education, skills, projects, certifications, and contact links directly from your real credentials.'}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {hasResume ? (
                <>
                  <button
                    type="button"
                    onClick={onDownloadResume}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0A1628] transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenImporter}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#33517D] bg-[#0F213E] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#60A5FA] hover:bg-[#152B4F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
                  >
                    <FileUp className="h-4 w-4" aria-hidden="true" />
                    <span>Update Resume</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onOpenImporter}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
                  >
                    <FileUp className="h-4 w-4" aria-hidden="true" />
                    <span>Upload or Paste Resume</span>
                  </button>
                  <a
                    href="#about"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#33517D] bg-[#0F213E] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#60A5FA] hover:bg-[#152B4F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                  >
                    <span>Explore Sections</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#0F213E]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Minimalist dark blue and white architectural workspace"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col justify-end bg-gradient-to-br from-[#0F213E] via-[#132C52] to-[#0A1628] p-8">
                  <p className="font-display text-xl font-semibold text-white">
                    {data.fullName || 'Portfolio Overview'}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {data.headline || 'Dark Blue & White Editorial Layout'}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#1E3A5F] pt-8 sm:grid-cols-4 sm:gap-6">
          {summaryItems.map((item) => (
            <div key={item.label} className="rounded-xl border border-[#1E3A5F] bg-[#0F213E] px-5 py-4">
              <div className="font-mono text-2xl font-medium tabular-nums text-white sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
