import { FileText, Plus, Trash2, Upload, X } from 'lucide-react';
import { ChangeEvent, useEffect, useState } from 'react';
import {
  CertificationEntry,
  EMPTY_PORTFOLIO_DATA,
  EducationEntry,
  PortfolioData,
  ProjectEntry,
} from '../types/portfolio';
import { extractResumeFile, parseResumeText } from '../utils/resumeParser';

interface ResumeImporterModalProps {
  isOpen: boolean;
  data: PortfolioData;
  onSave: (nextData: PortfolioData) => void;
  onClose: () => void;
}

type ModalTab = 'upload' | 'edit';

export function ResumeImporterModal({
  isOpen,
  data,
  onSave,
  onClose,
}: ResumeImporterModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('upload');
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [pastedText, setPastedText] = useState<string>(data.rawResumeText || '');
  const [isParsing, setIsParsing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(data);
      setPastedText(data.rawResumeText || '');
      setErrorMessage(null);
      setStatusMessage(null);
    }
  }, [isOpen, data]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsParsing(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const result = await extractResumeFile(file);
      if (result.parsedJson) {
        const merged: PortfolioData = {
          ...result.parsedJson,
          resumeFile: {
            name: file.name,
            dataUrl: result.dataUrl,
            mimeType: file.type || 'application/json',
          },
        };
        setDraft(merged);
        setStatusMessage(`Loaded structured data from ${file.name}. Review fields below or save.`);
        setActiveTab('edit');
      } else {
        const extractedText = result.text.trim();
        if (!extractedText) {
          setErrorMessage(
            'No selectable text was found in this PDF (it may be an image scan). Please paste your resume text below or enter your details in the Edit Details tab.'
          );
          setDraft((prev) => ({
            ...prev,
            resumeFile: {
              name: file.name,
              dataUrl: result.dataUrl,
              mimeType: file.type || 'application/pdf',
            },
          }));
          return;
        }
        setPastedText(extractedText);
        const parsed = parseResumeText(extractedText);
        setDraft({
          ...parsed,
          resumeFile: {
            name: file.name,
            dataUrl: result.dataUrl,
            mimeType: file.type || 'application/pdf',
          },
        });
        setStatusMessage(`Extracted resume details from ${file.name}. Please verify accuracy before saving.`);
        setActiveTab('edit');
      }
    } catch {
      setErrorMessage('Could not read the selected file. Please try a PDF, TXT, or MD resume, or paste the text below.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleExtractPastedText = () => {
    const trimmed = pastedText.trim();
    if (!trimmed) {
      setErrorMessage('Paste your resume text first before extracting.');
      return;
    }
    setErrorMessage(null);
    const parsed = parseResumeText(trimmed);
    setDraft((prev) => ({
      ...parsed,
      resumeFile: prev.resumeFile,
    }));
    setStatusMessage('Resume details extracted. Review and save whenever ready.');
    setActiveTab('edit');
  };

  const handleCommaListChange = (
    field: keyof PortfolioData['skills'],
    value: string
  ) => {
    const items = value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setDraft((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [field]: items,
      },
    }));
  };

  const addEducation = () => {
    const next: EducationEntry = {
      id: `edu-${Date.now()}`,
      collegeName: '',
      courseAndDepartment: '',
      duration: '',
      academicDetails: '',
    };
    setDraft((prev) => ({ ...prev, education: [...prev.education, next] }));
  };

  const updateEducation = (id: string, patch: Partial<EducationEntry>) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const removeEducation = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  };

  const addProject = () => {
    const next: ProjectEntry = {
      id: `proj-${Date.now()}`,
      title: '',
      description: '',
      technologies: [],
      link: '',
    };
    setDraft((prev) => ({ ...prev, projects: [...prev.projects, next] }));
  };

  const updateProject = (id: string, patch: Partial<ProjectEntry>) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const removeProject = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addCertification = () => {
    const next: CertificationEntry = {
      id: `cert-${Date.now()}`,
      title: '',
      issuer: '',
      date: '',
      details: '',
    };
    setDraft((prev) => ({
      ...prev,
      certifications: [...prev.certifications, next],
    }));
  };

  const updateCertification = (id: string, patch: Partial<CertificationEntry>) => {
    setDraft((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const removeCertification = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  const handleReset = () => {
    setDraft({ ...EMPTY_PORTFOLIO_DATA });
    setPastedText('');
    setStatusMessage('Cleared all fields.');
    setErrorMessage(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="importer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#0A1628] px-6 py-4 text-white">
          <div>
            <h2 id="importer-modal-title" className="font-display text-lg font-bold">
              Import &amp; Verify Resume Details
            </h2>
            <p className="text-xs text-slate-300">
              Only exact information from your resume is used—nothing is invented.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33517D] text-slate-200 transition-colors hover:bg-[#152B4F] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/80 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'upload'
                  ? 'bg-white text-[#0A1628] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Upload or Paste Resume
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('edit')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'edit'
                  ? 'bg-white text-[#0A1628] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Review &amp; Edit Fields
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {errorMessage && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
              {errorMessage}
            </div>
          )}
          {statusMessage && (
            <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-[#1D4ED8]">
              {statusMessage}
            </div>
          )}

          {activeTab === 'upload' ? (
            <div className="space-y-6">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition-colors hover:border-[#1D4ED8] hover:bg-blue-50/40">
                <Upload className="h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
                <span className="mt-3 font-display text-base font-semibold text-[#0A1628]">
                  {isParsing ? 'Reading resume file...' : 'Choose your resume file (.pdf, .txt, .md)'}
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  Uploaded PDFs are also saved locally for your Download Resume button.
                </span>
                <input
                  type="file"
                  accept=".pdf,.txt,.md,.json,application/pdf,text/plain"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>

              <div>
                <label
                  htmlFor="paste-resume-textarea"
                  className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                >
                  <FileText className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Or paste your resume text directly</span>
                </label>
                <textarea
                  id="paste-resume-textarea"
                  rows={8}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste the full text of your resume here (Name, Career Objective, Education, Skills, Projects, Certifications, Email, LinkedIn, GitHub)..."
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                />
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleExtractPastedText}
                    className="inline-flex min-h-[40px] items-center rounded-lg bg-[#0A1628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#152B4F] cursor-pointer"
                  >
                    Extract From Pasted Text
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Profile / Role Title</label>
                  <input
                    type="text"
                    value={draft.headline}
                    onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Career Objective</label>
                <textarea
                  rows={3}
                  value={draft.careerObjective}
                  onChange={(e) => setDraft({ ...draft, careerObjective: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Personal Introduction</label>
                  <textarea
                    rows={3}
                    value={draft.about.introduction}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, introduction: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Educational Background</label>
                  <textarea
                    rows={3}
                    value={draft.about.educationalBackground}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, educationalBackground: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Career Interests</label>
                  <textarea
                    rows={3}
                    value={draft.about.careerInterests}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, careerInterests: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <h3 className="font-display text-sm font-bold text-[#0A1628]">
                  Skills (comma-separated)
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Programming Languages
                    </label>
                    <input
                      type="text"
                      value={draft.skills.programmingLanguages.join(', ')}
                      onChange={(e) => handleCommaListChange('programmingLanguages', e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Technical Skills
                    </label>
                    <input
                      type="text"
                      value={draft.skills.technicalSkills.join(', ')}
                      onChange={(e) => handleCommaListChange('technicalSkills', e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Computer Skills
                    </label>
                    <input
                      type="text"
                      value={draft.skills.computerSkills.join(', ')}
                      onChange={(e) => handleCommaListChange('computerSkills', e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      AI Tools Knowledge
                    </label>
                    <input
                      type="text"
                      value={draft.skills.aiTools.join(', ')}
                      onChange={(e) => handleCommaListChange('aiTools', e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#0A1628]">Education</h3>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0A1628] hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Education</span>
                  </button>
                </div>
                {draft.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      placeholder="College / Institution Name"
                      value={edu.collegeName}
                      onChange={(e) => updateEducation(edu.id, { collegeName: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Course & Department"
                      value={edu.courseAndDepartment}
                      onChange={(e) =>
                        updateEducation(edu.id, { courseAndDepartment: e.target.value })
                      }
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Years / Duration"
                      value={edu.duration}
                      onChange={(e) => updateEducation(edu.id, { duration: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="CGPA / Percentage / Details"
                        value={edu.academicDetails}
                        onChange={(e) =>
                          updateEducation(edu.id, { academicDetails: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeEducation(edu.id)}
                        aria-label="Remove education entry"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#0A1628]">Projects</h3>
                  <button
                    type="button"
                    onClick={addProject}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0A1628] hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Project</span>
                  </button>
                </div>
                {draft.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Project Title"
                        value={proj.title}
                        onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeProject(proj.id)}
                        aria-label="Remove project entry"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Technologies used (comma-separated)"
                      value={proj.technologies.join(', ')}
                      onChange={(e) =>
                        updateProject(proj.id, {
                          technologies: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Project description"
                      value={proj.description}
                      onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#0A1628]">
                    Certifications &amp; Achievements
                  </h3>
                  <button
                    type="button"
                    onClick={addCertification}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0A1628] hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Certification</span>
                  </button>
                </div>
                {draft.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3"
                  >
                    <input
                      type="text"
                      placeholder="Certificate / Course Title"
                      value={cert.title}
                      onChange={(e) => updateCertification(cert.id, { title: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Issuer / Platform"
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Year"
                        value={cert.date}
                        onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeCertification(cert.id)}
                        aria-label="Remove certification entry"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <h3 className="font-display text-sm font-bold text-[#0A1628]">Contact Links</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Email</label>
                    <input
                      type="email"
                      value={draft.contact.email}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, email: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">LinkedIn URL</label>
                    <input
                      type="url"
                      value={draft.contact.linkedin}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, linkedin: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">GitHub URL</label>
                    <input
                      type="url"
                      value={draft.contact.github}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, github: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-600 hover:text-red-700 cursor-pointer"
          >
            Clear All Fields
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[#0A1628] px-5 py-2 text-xs font-semibold text-white hover:bg-[#152B4F] cursor-pointer"
            >
              Save to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
