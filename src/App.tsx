import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { EducationSection } from './components/EducationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrintResumeSheet } from './components/PrintResumeSheet';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeAndContactSection } from './components/ResumeAndContactSection';
import { ResumeImporterModal } from './components/ResumeImporterModal';
import { SkillsSection } from './components/SkillsSection';
import {
  EMPTY_PORTFOLIO_DATA,
  PortfolioData,
  isPortfolioPopulated,
} from './types/portfolio';
import { triggerResumeDownload } from './utils/resumeDownload';

const STORAGE_KEY = 'personal_portfolio_resume_data_v1';

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioData>;
        return {
          ...EMPTY_PORTFOLIO_DATA,
          ...parsed,
          about: { ...EMPTY_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
          skills: { ...EMPTY_PORTFOLIO_DATA.skills, ...(parsed.skills || {}) },
          contact: { ...EMPTY_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
          education: Array.isArray(parsed.education) ? parsed.education : [],
          projects: Array.isArray(parsed.projects) ? parsed.projects : [],
          certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
        };
      }
    } catch {
      return EMPTY_PORTFOLIO_DATA;
    }
    return EMPTY_PORTFOLIO_DATA;
  });

  const [isImporterOpen, setIsImporterOpen] = useState(false);

  const hasResume = isPortfolioPopulated(portfolioData);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    } catch {
      // Ignore storage quota errors if large PDF dataUrl exceeds localStorage
    }
    if (portfolioData.fullName) {
      document.title = `${portfolioData.fullName} — Personal Portfolio`;
    } else {
      document.title = 'Personal Portfolio';
    }
  }, [portfolioData]);

  const handleSavePortfolio = (nextData: PortfolioData) => {
    setPortfolioData(nextData);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar
          brandName={portfolioData.fullName}
          hasResume={hasResume}
          onOpenImporter={() => setIsImporterOpen(true)}
          onDownloadResume={() => triggerResumeDownload(portfolioData)}
        />

        <main>
          <HeroSection
            data={portfolioData}
            hasResume={hasResume}
            onOpenImporter={() => setIsImporterOpen(true)}
            onDownloadResume={() => triggerResumeDownload(portfolioData)}
          />

          <AboutSection
            data={portfolioData}
            onOpenImporter={() => setIsImporterOpen(true)}
          />

          <SkillsSection
            skills={portfolioData.skills}
            onOpenImporter={() => setIsImporterOpen(true)}
          />

          <EducationSection
            education={portfolioData.education}
            onOpenImporter={() => setIsImporterOpen(true)}
          />

          <ProjectsSection
            projects={portfolioData.projects}
            onOpenImporter={() => setIsImporterOpen(true)}
          />

          <CertificationsSection
            certifications={portfolioData.certifications}
            onOpenImporter={() => setIsImporterOpen(true)}
          />

          <ResumeAndContactSection
            data={portfolioData}
            hasResume={hasResume}
            onDownloadResume={() => triggerResumeDownload(portfolioData)}
            onPrintResume={() => window.print()}
            onOpenImporter={() => setIsImporterOpen(true)}
          />
        </main>

        <PrintResumeSheet data={portfolioData} />

        <ResumeImporterModal
          isOpen={isImporterOpen}
          data={portfolioData}
          onSave={handleSavePortfolio}
          onClose={() => setIsImporterOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
