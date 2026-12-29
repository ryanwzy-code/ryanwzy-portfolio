import rawResumeMarkdown from './resume.md?raw';

export type ResumeLang = 'en' | 'zh';

export interface ResumeEntry {
  heading: string;
  subheadings: string[];
  bullets: string[];
}

export interface ResumeSkill {
  label: string;
  value: string;
}

export interface ResumeSection {
  title: string;
  entries: ResumeEntry[];
  skills: ResumeSkill[];
}

export interface ParsedResume {
  name: string;
  role: string;
  contacts: { label: string; value: string }[];
  sections: ResumeSection[];
}

function parseSingleResume(markdown: string): ParsedResume {
  const lines = markdown.split(/\r?\n/);
  let name = '';
  let role = '';
  const contacts: { label: string; value: string }[] = [];
  const sections: ResumeSection[] = [];

  let currentSection: ResumeSection | null = null;
  let currentEntry: ResumeEntry | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('<!--')) continue;

    if (line.startsWith('# ')) {
      name = line.slice(2).trim();
      continue;
    }

    if (line.startsWith('> ')) {
      role = line.slice(2).trim();
      continue;
    }

    if (line.startsWith('## ')) {
      currentEntry = null;
      currentSection = {
        title: line.slice(3).trim(),
        entries: [],
        skills: [],
      };
      sections.push(currentSection);
      continue;
    }

    if (line.startsWith('### ') && currentSection) {
      const parts = line
        .slice(4)
        .split('|')
        .map((p) => p.trim())
        .filter(Boolean);
      currentEntry = {
        heading: parts[0] ?? '',
        subheadings: parts.slice(1),
        bullets: [],
      };
      currentSection.entries.push(currentEntry);
      continue;
    }

    if (line.startsWith('- ')) {
      const content = line.slice(2).trim();

      // Header contacts (before first ## section)
      if (!currentSection) {
        const colonIdx = content.indexOf(':');
        if (colonIdx !== -1) {
          contacts.push({
            label: content.slice(0, colonIdx).trim(),
            value: content.slice(colonIdx + 1).trim(),
          });
        }
        continue;
      }

      // Bold key-value skill lines: - **Design**: ...
      const skillMatch = content.match(/^\*\*(.+?)\*\*:\s*(.+)$/);
      if (skillMatch && !currentEntry) {
        currentSection.skills.push({
          label: skillMatch[1].trim(),
          value: skillMatch[2].trim(),
        });
        continue;
      }

      if (currentEntry) {
        currentEntry.bullets.push(content);
      }
    }
  }

  return { name, role, contacts, sections };
}

export function getParsedResumes(): Record<ResumeLang, ParsedResume> {
  const enMarker = '<!-- lang:en -->';
  const zhMarker = '<!-- lang:zh -->';

  const enStart = rawResumeMarkdown.indexOf(enMarker);
  const zhStart = rawResumeMarkdown.indexOf(zhMarker);

  const enSlice =
    enStart !== -1 && zhStart !== -1
      ? rawResumeMarkdown.slice(enStart + enMarker.length, zhStart)
      : rawResumeMarkdown;
  const zhSlice =
    zhStart !== -1 ? rawResumeMarkdown.slice(zhStart + zhMarker.length) : rawResumeMarkdown;

  return {
    en: parseSingleResume(enSlice),
    zh: parseSingleResume(zhSlice),
  };
}
