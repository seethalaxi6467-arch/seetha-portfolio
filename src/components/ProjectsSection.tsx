import { ArrowUpRight, FolderKanban, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectEntry } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectEntry[];
  onOpenImporter: () => void;
}

export function ProjectsSection({ projects, onOpenImporter }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  return (
    <section id="projects" className="no-print bg-[#0A1628] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1E3A5F] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#93C5FD]">04. My Projects</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected Engineering &amp; Academic Work
            </h2>
          </div>
          <p className="text-sm text-slate-300">
            Click any project to inspect its full description and technologies
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1E3A5F] bg-[#0F213E] p-7 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#60A5FA]"
              >
                <div>
                  <p className="font-mono text-xs font-medium tabular-nums text-[#93C5FD]">
                    Project {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>

                  {project.technologies.length > 0 && (
                    <p className="mt-3 text-xs font-medium text-slate-300">
                      {project.technologies.join(' · ')}
                    </p>
                  )}

                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-300">
                    {project.description || 'Details extracted from your resume.'}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1E3A5F] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-white transition-colors hover:text-[#93C5FD] cursor-pointer"
                  >
                    View Project Details
                  </button>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#93C5FD] hover:text-white"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1E3A5F] bg-[#0F213E] p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#33517D] bg-[#0A1628] text-[#93C5FD]">
                <FolderKanban className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  No projects imported yet
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Import your resume to showcase your project titles, descriptions, and technologies used.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenImporter}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Projects
            </button>
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#1E3A5F] bg-[#0F213E] p-7 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1E3A5F] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#93C5FD]">Project Details</p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33517D] text-slate-200 transition-colors hover:bg-[#152B4F] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedProject.technologies.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-400">Technologies Used</p>
                <p className="mt-1.5 text-sm font-medium text-[#93C5FD]">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-400">Description</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {selectedProject.description || 'No description provided.'}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-[#1E3A5F] pt-5">
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-100"
                >
                  <span>Visit Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#33517D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#152B4F] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
