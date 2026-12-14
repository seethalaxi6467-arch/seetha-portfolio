import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  brandName: string;
  hasResume: boolean;
  onOpenImporter: () => void;
  onDownloadResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  brandName,
  hasResume,
  onOpenImporter,
  onDownloadResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#1E3A5F] bg-[#0A1628]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
        >
          {brandName || 'Portfolio'}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {hasResume ? (
            <button
              type="button"
              onClick={onDownloadResume}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0A1628] transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
            >
              Download Resume
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenImporter}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
            >
              Import Resume
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1E3A5F] text-white transition-colors hover:bg-[#0F213E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E3A5F] bg-[#0A1628] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-[#0F213E] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (hasResume) {
                  onDownloadResume();
                } else {
                  onOpenImporter();
                }
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#0A1628] transition-colors hover:bg-slate-100 cursor-pointer"
            >
              {hasResume ? 'Download Resume' : 'Import Resume'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
