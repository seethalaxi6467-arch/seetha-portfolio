import { PortfolioData } from '../types/portfolio';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildPrintableResumeHtml(data: PortfolioData): string {
  const skillGroups = [
    { label: 'Programming Languages', items: data.skills.programmingLanguages },
    { label: 'Technical Skills', items: data.skills.technicalSkills },
    { label: 'Computer Skills', items: data.skills.computerSkills },
    { label: 'AI Tools Knowledge', items: data.skills.aiTools },
  ].filter((g) => g.items.length > 0);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(data.fullName || 'Resume')}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 40px auto; max-width: 780px; line-height: 1.55; padding: 0 24px; }
  h1 { color: #0a1628; font-size: 28px; margin: 0 0 4px; }
  .headline { color: #1d4ed8; font-size: 15px; font-weight: 600; margin: 0 0 8px; }
  .contact { font-size: 13px; color: #475569; margin-bottom: 24px; border-bottom: 2px solid #0a1628; padding-bottom: 12px; }
  h2 { color: #0a1628; font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin: 22px 0 10px; }
  p { margin: 0 0 10px; font-size: 14px; }
  .item { margin-bottom: 12px; }
  .item-title { font-weight: 600; color: #0f172a; font-size: 14px; }
  .item-meta { font-size: 13px; color: #475569; }
</style>
</head>
<body>
  <h1>${escapeHtml(data.fullName || 'Resume')}</h1>
  ${data.headline ? `<div class="headline">${escapeHtml(data.headline)}</div>` : ''}
  <div class="contact">
    ${[data.contact.email, data.contact.linkedin, data.contact.github].filter(Boolean).map(escapeHtml).join(' &middot; ')}
  </div>
  ${data.careerObjective ? `<h2>Career Objective</h2><p>${escapeHtml(data.careerObjective)}</p>` : ''}
  ${skillGroups.length > 0 ? `<h2>Skills</h2>${skillGroups.map((g) => `<p><strong>${escapeHtml(g.label)}:</strong> ${escapeHtml(g.items.join(', '))}</p>`).join('')}` : ''}
  ${data.education.length > 0 ? `<h2>Education</h2>${data.education.map((e) => `<div class="item"><div class="item-title">${escapeHtml(e.collegeName)}</div><div class="item-meta">${escapeHtml([e.courseAndDepartment, e.duration].filter(Boolean).join(' · '))}</div>${e.academicDetails ? `<p>${escapeHtml(e.academicDetails)}</p>` : ''}</div>`).join('')}` : ''}
  ${data.projects.length > 0 ? `<h2>Projects</h2>${data.projects.map((p) => `<div class="item"><div class="item-title">${escapeHtml(p.title)}</div>${p.technologies.length > 0 ? `<div class="item-meta">${escapeHtml(p.technologies.join(' · '))}</div>` : ''}${p.description ? `<p>${escapeHtml(p.description)}</p>` : ''}</div>`).join('')}` : ''}
  ${data.certifications.length > 0 ? `<h2>Certifications</h2>${data.certifications.map((c) => `<div class="item"><div class="item-title">${escapeHtml(c.title)}</div><div class="item-meta">${escapeHtml([c.issuer, c.date].filter(Boolean).join(' · '))}</div>${c.details ? `<p>${escapeHtml(c.details)}</p>` : ''}</div>`).join('')}` : ''}
</body>
</html>`;
}

export function triggerResumeDownload(data: PortfolioData): void {
  if (data.resumeFile?.dataUrl) {
    const link = document.createElement('a');
    link.href = data.resumeFile.dataUrl;
    link.download = data.resumeFile.name || 'Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const html = buildPrintableResumeHtml(data);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const safeName = (data.fullName || 'Resume').replace(/[^a-zA-Z0-9_-]+/g, '_');
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}_Resume.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
