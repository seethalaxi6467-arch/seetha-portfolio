import { Check, Copy, Download, FileUp, Mail, Printer } from 'lucide-react';
import { useState } from 'react';
import { PortfolioData } from '../types/portfolio';

interface ResumeAndContactSectionProps {
  data: PortfolioData;
  hasResume: boolean;
  onDownloadResume: () => void;
  onPrintResume: () => void;
  onOpenImporter: () => void;
}

export function ResumeAndContactSection({
  data,
  hasResume,
  onDownloadResume,
  onPrintResume,
  onOpenImporter,
}: ResumeAndContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!data.contact.email) return;
    try {
      await navigator.clipboard.writeText(data.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <section id="resume" className="no-print border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8]">06. Resume</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl">
                Download or Print Full Resume
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {data.resumeFile?.name
                  ? `Ready to download your uploaded resume (${data.resumeFile.name}) or print a clean copy.`
                  : hasResume
                  ? 'Download a cleanly formatted copy of your resume or save it as a PDF using Print.'
                  : 'Upload your PDF or text resume to enable instant one-click resume downloads and populate all portfolio sections.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={hasResume ? onDownloadResume : onOpenImporter}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0A1628] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#152B4F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              {hasResume && (
                <button
                  type="button"
                  onClick={onPrintResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Save as PDF</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenImporter}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileUp className="h-4 w-4" aria-hidden="true" />
                <span>{hasResume ? 'Edit / Re-upload' : 'Import Resume'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="no-print bg-[#0A1628] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="border-b border-[#1E3A5F] pb-6">
            <p className="text-sm font-semibold text-[#93C5FD]">07. Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Connect With Me
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-[#1E3A5F] bg-[#0F213E] p-7">
              <div>
                <p className="text-xs font-semibold text-[#93C5FD]">Email Address</p>
                <p className="mt-3 break-all text-base font-medium text-white">
                  {data.contact.email || 'Not provided yet'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {data.contact.email ? (
                  <>
                    <a
                      href={`mailto:${data.contact.email}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-100"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#33517D] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-[#152B4F] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenImporter}
                    className="text-xs font-semibold text-[#93C5FD] hover:underline cursor-pointer"
                  >
                    Add email in Resume Editor
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#1E3A5F] bg-[#0F213E] p-7">
              <div>
                <p className="text-xs font-semibold text-[#93C5FD]">LinkedIn Profile</p>
                <p className="mt-3 break-all text-base font-medium text-white">
                  {data.contact.linkedin || 'Not provided yet'}
                </p>
              </div>
              <div className="mt-6">
                {data.contact.linkedin ? (
                  <a
                    href={data.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-[#33517D] bg-[#0A1628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA]"
                  >
                    View LinkedIn Profile
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenImporter}
                    className="text-xs font-semibold text-[#93C5FD] hover:underline cursor-pointer"
                  >
                    Add LinkedIn URL
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#1E3A5F] bg-[#0F213E] p-7">
              <div>
                <p className="text-xs font-semibold text-[#93C5FD]">GitHub Profile</p>
                <p className="mt-3 break-all text-base font-medium text-white">
                  {data.contact.github || 'Not provided yet'}
                </p>
              </div>
              <div className="mt-6">
                {data.contact.github ? (
                  <a
                    href={data.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-[#33517D] bg-[#0A1628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA]"
                  >
                    View GitHub Profile
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenImporter}
                    className="text-xs font-semibold text-[#93C5FD] hover:underline cursor-pointer"
                  >
                    Add GitHub URL
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1E3A5F] pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {data.fullName || 'Personal Portfolio'}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#home" className="hover:text-white">
                Back to Top
              </a>
              <a href="#projects" className="hover:text-white">
                Projects
              </a>
              <a href="#resume" className="hover:text-white">
                Resume
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
