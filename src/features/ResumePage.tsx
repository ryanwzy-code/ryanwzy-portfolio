import { useMemo } from 'react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { getParsedResumes, type ResumeSection } from '../content/resumeParser';
import { Button } from '../design-system/primitives/Primitives';
import './ResumePage.css';

function renderContactValue(label: string, value: string) {
  const lower = label.toLowerCase();
  if (lower.includes('email')) {
    return <a href={`mailto:${value}`}>{value}</a>;
  }
  if (
    lower.includes('website') ||
    lower.includes('linkedin') ||
    lower.includes('github')
  ) {
    const href = value.startsWith('http') ? value : `https://${value}`;
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {value}
      </a>
    );
  }
  return <span>{value}</span>;
}

function SectionBlock({ section }: { section: ResumeSection }) {
  return (
    <section className="resume-section">
      <h2 className="resume-section-title">{section.title}</h2>

      {section.entries.length > 0 && (
        <div className="resume-entries">
          {section.entries.map((entry, idx) => (
            <article key={`${entry.heading}-${idx}`} className="resume-entry">
              <div className="resume-entry-head">
                <div className="resume-entry-left">
                  <strong className="resume-entry-org">{entry.heading}</strong>
                  {entry.subheadings[0] && (
                    <span className="resume-entry-role">{entry.subheadings[0]}</span>
                  )}
                </div>
                {entry.subheadings.length > 1 && (
                  <div className="resume-entry-meta">
                    {entry.subheadings.slice(1).join(' · ')}
                  </div>
                )}
              </div>

              {entry.bullets.length > 0 && (
                <ul className="resume-bullets">
                  {entry.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}

      {section.skills.length > 0 && (
        <dl className="resume-skills">
          {section.skills.map((skill) => (
            <div key={skill.label} className="resume-skill-group">
              <dt>{skill.label}</dt>
              <dd>{skill.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export function ResumePage() {
  const { lang, setLang } = useDesignSystem();
  const resumes = useMemo(() => getParsedResumes(), []);
  const resume = resumes[lang];

  // Primary column: Work Experience & Awards/Honors; Side column: Education & Skills
  const sideSections = resume.sections.filter((s) =>
    /education|skills|教育|技能/i.test(s.title)
  );
  const mainSections = resume.sections.filter(
    (s) => !/education|skills|教育|技能/i.test(s.title)
  );

  return (
    <div className="resume-wrapper">
      <div className="resume-toolbar no-print">
        <div className="resume-toolbar-left">
          <Button
            variant={lang === 'en' ? 'primary' : 'subtle'}
            onClick={() => setLang('en')}
          >
            English
          </Button>
          <Button
            variant={lang === 'zh' ? 'primary' : 'subtle'}
            onClick={() => setLang('zh')}
          >
            中文
          </Button>
        </div>

        <div className="resume-toolbar-right">
          <span className="resume-source-hint">
            Source: <code>src/content/resume.md</code>
          </span>
          <Button variant="primary" onClick={() => window.print()}>
            Print / Save PDF
          </Button>
        </div>
      </div>

      <article className="resume-sheet" aria-label="One-Page Printable Resume">
        <header className="resume-header">
          <div>
            <h1 className="resume-name">{resume.name}</h1>
            <p className="resume-role">{resume.role}</p>
          </div>
          <ul className="resume-contacts">
            {resume.contacts.map((c) => (
              <li key={c.label}>{renderContactValue(c.label, c.value)}</li>
            ))}
          </ul>
        </header>

        <div className="resume-columns">
          <div className="resume-main-col">
            {mainSections.map((section) => (
              <SectionBlock key={section.title} section={section} />
            ))}
          </div>

          <aside className="resume-side-col">
            {sideSections.map((section) => (
              <SectionBlock key={section.title} section={section} />
            ))}
          </aside>
        </div>
      </article>
    </div>
  );
}
