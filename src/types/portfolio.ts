export interface EducationEntry {
  id: string;
  collegeName: string;
  courseAndDepartment: string;
  duration: string;
  academicDetails: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  details: string;
}

export interface UploadedResumeFile {
  name: string;
  dataUrl: string;
  mimeType: string;
}

export interface PortfolioData {
  fullName: string;
  headline: string;
  careerObjective: string;
  about: {
    introduction: string;
    educationalBackground: string;
    careerInterests: string;
  };
  skills: {
    programmingLanguages: string[];
    technicalSkills: string[];
    computerSkills: string[];
    aiTools: string[];
  };
  education: EducationEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
  resumeFile?: UploadedResumeFile;
  rawResumeText?: string;
}

export const EMPTY_PORTFOLIO_DATA: PortfolioData = {
  fullName: '',
  headline: '',
  careerObjective: '',
  about: {
    introduction: '',
    educationalBackground: '',
    careerInterests: '',
  },
  skills: {
    programmingLanguages: [],
    technicalSkills: [],
    computerSkills: [],
    aiTools: [],
  },
  education: [],
  projects: [],
  certifications: [],
  contact: {
    email: '',
    linkedin: '',
    github: '',
  },
};

export function isPortfolioPopulated(data: PortfolioData): boolean {
  return Boolean(
    data.fullName.trim() ||
      data.careerObjective.trim() ||
      data.about.introduction.trim() ||
      data.education.length > 0 ||
      data.projects.length > 0 ||
      data.certifications.length > 0 ||
      data.skills.programmingLanguages.length > 0 ||
      data.skills.technicalSkills.length > 0 ||
      data.skills.computerSkills.length > 0 ||
      data.skills.aiTools.length > 0 ||
      data.contact.email.trim()
  );
}
