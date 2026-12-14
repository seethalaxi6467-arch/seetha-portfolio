import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  CertificationEntry,
  EMPTY_PORTFOLIO_DATA,
  EducationEntry,
  PortfolioData,
  ProjectEntry,
} from '../types/portfolio';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

interface TextItemLike {
  str: string;
  transform: number[];
}

async function extractPdfText(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const items = textContent.items as TextItemLike[];

    const lines: Array<{ y: number; items: Array<{ x: number; str: string }> }> = [];

    for (const item of items) {
      const str = item.str;
      if (!str || !str.trim()) continue;
      const x = item.transform[4] ?? 0;
      const y = item.transform[5] ?? 0;

      let line = lines.find((l) => Math.abs(l.y - y) < 4);
      if (!line) {
        line = { y, items: [] };
        lines.push(line);
      }
      line.items.push({ x, str });
    }

    lines.sort((a, b) => b.y - a.y);
    const renderedLines = lines.map((line) => {
      line.items.sort((a, b) => a.x - b.x);
      return line.items.map((i) => i.str).join(' ').replace(/\s+/g, ' ').trim();
    });

    pageTexts.push(renderedLines.filter(Boolean).join('\n'));
  }

  return pageTexts.join('\n');
}

export async function extractResumeFile(
  file: File
): Promise<{ text: string; dataUrl: string; parsedJson?: PortfolioData }> {
  const dataUrl = await readFileAsDataUrl(file);
  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith('.json')) {
    const text = await file.text();
    const raw = JSON.parse(text) as Partial<PortfolioData>;
    const parsedJson: PortfolioData = {
      ...EMPTY_PORTFOLIO_DATA,
      ...raw,
      about: { ...EMPTY_PORTFOLIO_DATA.about, ...(raw.about || {}) },
      skills: { ...EMPTY_PORTFOLIO_DATA.skills, ...(raw.skills || {}) },
      contact: { ...EMPTY_PORTFOLIO_DATA.contact, ...(raw.contact || {}) },
      education: Array.isArray(raw.education) ? raw.education : [],
      projects: Array.isArray(raw.projects) ? raw.projects : [],
      certifications: Array.isArray(raw.certifications) ? raw.certifications : [],
    };
    return { text, dataUrl, parsedJson };
  }

  if (lowerName.endsWith('.pdf') || file.type === 'application/pdf') {
    const text = await extractPdfText(file);
    return { text, dataUrl };
  }

  const text = await file.text();
  return { text, dataUrl };
}

type SectionKey =
  | 'objective'
  | 'about'
  | 'skills'
  | 'education'
  | 'projects'
  | 'certifications'
  | 'interests'
  | 'contact'
  | 'experience';

const SECTION_PATTERNS: Array<{ key: SectionKey; pattern: RegExp }> = [
  { key: 'objective', pattern: /^(career\s+objective|objective|career\s+goal|summary|professional\s+summary|profile)$/i },
  { key: 'about', pattern: /^(about\s+me|about|personal\s+profile|introduction|bio)$/i },
  { key: 'skills', pattern: /^(skills|technical\s+skills|core\s+competencies|key\s+skills|skills\s*&\s*tools|technologies)$/i },
  { key: 'education', pattern: /^(education|academic\s+background|academic\s+qualifications|qualifications|academics)$/i },
  { key: 'projects', pattern: /^(projects|academic\s+projects|personal\s+projects|key\s+projects|project\s+work)$/i },
  { key: 'certifications', pattern: /^(certifications|certificates|courses|courses\s+completed|certifications\s*&\s*achievements|achievements|awards|honors)$/i },
  { key: 'interests', pattern: /^(career\s+interests|interests|areas\s+of\s+interest|hobbies)$/i },
  { key: 'experience', pattern: /^(experience|work\s+experience|internships|internship)$/i },
  { key: 'contact', pattern: /^(contact|contact\s+details|personal\s+details)$/i },
];

function detectSectionHeader(line: string): SectionKey | null {
  const cleaned = line
    .replace(/^[\d.\-*•#:\s]+/, '')
    .replace(/[:\-–—\s]+$/, '')
    .trim();
  if (!cleaned || cleaned.length > 48) return null;
  for (const entry of SECTION_PATTERNS) {
    if (entry.pattern.test(cleaned)) {
      return entry.key;
    }
  }
  return null;
}

const KNOWN_LANGUAGES = new Set([
  'c', 'c++', 'c#', 'java', 'python', 'javascript', 'typescript', 'html', 'html5',
  'css', 'css3', 'sql', 'php', 'ruby', 'go', 'golang', 'rust', 'kotlin', 'swift',
  'r', 'dart', 'scala', 'bash', 'shell', 'perl', 'matlab', 'vba',
]);

const KNOWN_AI_TOOLS = new Set([
  'chatgpt', 'claude', 'gemini', 'google gemini', 'copilot', 'github copilot',
  'cursor', 'perplexity', 'midjourney', 'dall-e', 'dalle', 'notebooklm',
  'langchain', 'hugging face', 'huggingface', 'openai', 'tensorflow', 'pytorch',
  'scikit-learn', 'keras', 'stable diffusion', 'ollama', 'prompt engineering',
  'ai tools', 'generative ai',
]);

const KNOWN_COMPUTER_SKILLS = new Set([
  'ms office', 'microsoft office', 'ms word', 'ms excel', 'excel', 'word',
  'powerpoint', 'ms powerpoint', 'google workspace', 'google docs', 'google sheets',
  'windows', 'linux', 'ubuntu', 'macos', 'git', 'github', 'vs code', 'vscode',
  'visual studio code', 'figma', 'canva', 'photoshop', 'tally', 'typing',
  'computer fundamentals', 'internet', 'spreadsheet',
]);

function splitSkillTokens(text: string): string[] {
  return text
    .split(/[,|•·;/]+/)
    .map((s) => s.replace(/^[\-*•\d.)\s]+/, '').trim())
    .filter((s) => s.length > 0 && s.length <= 60);
}

function dedupe(items: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

function parseSkillsLines(lines: string[]): PortfolioData['skills'] {
  const programmingLanguages: string[] = [];
  const technicalSkills: string[] = [];
  const computerSkills: string[] = [];
  const aiTools: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const colonIndex = line.indexOf(':');
    if (colonIndex > 0 && colonIndex < 36) {
      const label = line.slice(0, colonIndex).toLowerCase();
      const rest = line.slice(colonIndex + 1);
      const tokens = splitSkillTokens(rest);

      if (label.includes('language') || label.includes('programming')) {
        programmingLanguages.push(...tokens);
        continue;
      }
      if (label.includes('ai') || label.includes('artificial intelligence') || label.includes('generative')) {
        aiTools.push(...tokens);
        continue;
      }
      if (label.includes('computer') || label.includes('office') || label.includes('software') || label.includes('operating')) {
        computerSkills.push(...tokens);
        continue;
      }
      if (label.includes('technical') || label.includes('framework') || label.includes('web') || label.includes('database') || label.includes('tool')) {
        technicalSkills.push(...tokens);
        continue;
      }
    }

    const tokens = splitSkillTokens(line);
    for (const token of tokens) {
      const lower = token.toLowerCase();
      if (KNOWN_LANGUAGES.has(lower)) {
        programmingLanguages.push(token);
      } else if (KNOWN_AI_TOOLS.has(lower) || /\b(ai|gpt|llm|gemini|claude|copilot)\b/i.test(lower)) {
        aiTools.push(token);
      } else if (KNOWN_COMPUTER_SKILLS.has(lower)) {
        computerSkills.push(token);
      } else {
        technicalSkills.push(token);
      }
    }
  }

  return {
    programmingLanguages: dedupe(programmingLanguages),
    technicalSkills: dedupe(technicalSkills),
    computerSkills: dedupe(computerSkills),
    aiTools: dedupe(aiTools),
  };
}

function parseEducationLines(lines: string[]): EducationEntry[] {
  const blocks: string[][] = [];
  let current: string[] = [];

  const degreeOrCollegePattern =
    /\b(b\.?tech|b\.?e\.?|b\.?sc|b\.?c\.?a|m\.?tech|m\.?sc|m\.?c\.?a|bachelor|master|diploma|university|college|institute|school|high\s+school|intermediate|puc|12th|10th|hsc|ssc)\b/i;

  for (const raw of lines) {
    const line = raw.replace(/^[\-*•\s]+/, '').trim();
    if (!line) {
      if (current.length > 0) {
        blocks.push(current);
        current = [];
      }
      continue;
    }

    if (current.length >= 2 && degreeOrCollegePattern.test(line)) {
      blocks.push(current);
      current = [line];
    } else {
      current.push(line);
    }
  }
  if (current.length > 0) blocks.push(current);

  const yearPattern = /\b(19|20)\d{2}\s*(?:[-–—to]+\s*(?:(19|20)\d{2}|present|pursuing|current))?\b/i;

  return blocks.map((block, idx) => {
    const joined = block.join(' | ');
    const yearMatch = joined.match(yearPattern);
    const duration = yearMatch ? yearMatch[0] : '';

    let collegeName = '';
    let courseAndDepartment = '';
    const detailLines: string[] = [];

    for (const line of block) {
      if (!collegeName && /\b(university|college|institute|school|academy|polytechnic)\b/i.test(line)) {
        collegeName = line.replace(yearPattern, '').replace(/[,|\-–—\s]+$/, '').trim();
      } else if (
        !courseAndDepartment &&
        /\b(b\.?tech|b\.?e\.?|b\.?sc|b\.?c\.?a|m\.?tech|m\.?sc|m\.?c\.?a|bachelor|master|diploma|engineering|computer|science|arts|commerce|department|12th|10th|hsc|ssc|intermediate)\b/i.test(line)
      ) {
        courseAndDepartment = line.replace(yearPattern, '').replace(/[,|\-–—\s]+$/, '').trim();
      } else {
        detailLines.push(line);
      }
    }

    if (!collegeName && block[0]) {
      collegeName = block[0].replace(yearPattern, '').trim();
    }
    if (!courseAndDepartment && block[1] && block[1] !== collegeName) {
      courseAndDepartment = block[1].replace(yearPattern, '').trim();
    }

    return {
      id: `edu-${idx + 1}`,
      collegeName,
      courseAndDepartment,
      duration,
      academicDetails: detailLines.join(' · '),
    };
  });
}

function parseProjectLines(lines: string[]): ProjectEntry[] {
  const blocks: string[][] = [];
  let current: string[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (current.length > 0) {
        blocks.push(current);
        current = [];
      }
      continue;
    }

    const isNumberedOrTitled =
      /^(\d+[.)]\s+|project\s*\d*[:\-])/i.test(line) ||
      (!/^[•\-*]/.test(line) && current.length >= 2 && line.length < 75 && !/[.!?]$/.test(line));

    if (isNumberedOrTitled && current.length > 0) {
      blocks.push(current);
      current = [line];
    } else {
      current.push(line);
    }
  }
  if (current.length > 0) blocks.push(current);

  return blocks.map((block, idx) => {
    const first = block[0].replace(/^[\d.)\-*•\s]+/, '').trim();
    let title = first;
    let technologies: string[] = [];
    const descParts: string[] = [];
    let link: string | undefined;

    if (first.includes('|')) {
      const [t, techPart] = first.split('|', 2);
      title = t.trim();
      technologies.push(...splitSkillTokens(techPart));
    } else if (first.includes('–') || first.includes('—')) {
      const parts = first.split(/[–—]/, 2);
      if (parts[0].trim().length <= 55) {
        title = parts[0].trim();
        if (parts[1]) descParts.push(parts[1].trim());
      }
    }

    for (let i = 1; i < block.length; i += 1) {
      const line = block[i].replace(/^[\-*•\s]+/, '').trim();
      const urlMatch = line.match(/https?:\/\/[^\s)]+/i);
      if (urlMatch) {
        link = urlMatch[0];
      }
      if (/^(tech\s*stack|technologies|tools|built\s+with|stack)\s*:/i.test(line)) {
        const afterColon = line.slice(line.indexOf(':') + 1);
        technologies.push(...splitSkillTokens(afterColon));
      } else {
        descParts.push(line);
      }
    }

    return {
      id: `proj-${idx + 1}`,
      title,
      description: descParts.join(' '),
      technologies: dedupe(technologies),
      link,
    };
  });
}

function parseCertificationLines(lines: string[]): CertificationEntry[] {
  const entries: CertificationEntry[] = [];
  const yearPattern = /\b(19|20)\d{2}\b/;

  for (let i = 0; i < lines.length; i += 1) {
    const clean = lines[i].replace(/^[\-*•\d.)\s]+/, '').trim();
    if (!clean) continue;

    const yearMatch = clean.match(yearPattern);
    const date = yearMatch ? yearMatch[0] : '';
    const withoutDate = clean.replace(yearPattern, '').replace(/[()|\-–—,\s]+$/, '').trim();

    const separatorSplit = withoutDate.split(/\s*(?:[-–—|]|by|from)\s*/i);
    const title = separatorSplit[0]?.trim() || withoutDate;
    const issuer = separatorSplit[1]?.trim() || '';

    entries.push({
      id: `cert-${entries.length + 1}`,
      title,
      issuer,
      date,
      details: separatorSplit.slice(2).join(' · ').trim(),
    });
  }

  return entries;
}

export function parseResumeText(rawText: string): PortfolioData {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return { ...EMPTY_PORTFOLIO_DATA };

  const lines = normalized.split('\n').map((l) => l.trim());

  const emailMatch = normalized.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const linkedinMatch = normalized.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9._-]+/i);
  const githubMatch = normalized.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9._-]+/i);

  const sections: Record<SectionKey, string[]> = {
    objective: [],
    about: [],
    skills: [],
    education: [],
    projects: [],
    certifications: [],
    interests: [],
    contact: [],
    experience: [],
  };

  const headerLines: string[] = [];
  let activeSection: SectionKey | null = null;

  for (const line of lines) {
    const maybeSection = detectSectionHeader(line);
    if (maybeSection) {
      activeSection = maybeSection;
      continue;
    }

    if (!activeSection) {
      if (line) headerLines.push(line);
    } else {
      sections[activeSection].push(line);
    }
  }

  let fullName = '';
  let headline = '';

  for (const line of headerLines) {
    if (
      !fullName &&
      !/@|linkedin|github|http|\+?\d[\d\s\-()]{7,}|resume|curriculum\s+vitae/i.test(line) &&
      line.split(/\s+/).length <= 6
    ) {
      fullName = line;
    } else if (
      fullName &&
      !headline &&
      !/@|linkedin|github|http|\+?\d[\d\s\-()]{7,}/i.test(line) &&
      line.length <= 90
    ) {
      headline = line;
    }
  }

  const objectiveText = sections.objective.filter(Boolean).join(' ');
  const aboutText = sections.about.filter(Boolean).join(' ');
  const interestsText = sections.interests.filter(Boolean).join(', ');
  const education = parseEducationLines(sections.education);
  const skills = parseSkillsLines(sections.skills);
  const projects = parseProjectLines(sections.projects);
  const certifications = parseCertificationLines(sections.certifications);

  const educationalSummary =
    education.length > 0
      ? education
          .map((e) => [e.courseAndDepartment, e.collegeName, e.duration].filter(Boolean).join(', '))
          .join(' | ')
      : '';

  const formatUrl = (url?: string) => {
    if (!url) return '';
    return url.startsWith('http') ? url : `https://${url}`;
  };

  return {
    fullName,
    headline,
    careerObjective: objectiveText,
    about: {
      introduction: aboutText || objectiveText,
      educationalBackground: educationalSummary,
      careerInterests: interestsText,
    },
    skills,
    education,
    projects,
    certifications,
    contact: {
      email: emailMatch ? emailMatch[0] : '',
      linkedin: formatUrl(linkedinMatch?.[0]),
      github: formatUrl(githubMatch?.[0]),
    },
    rawResumeText: normalized,
  };
}
