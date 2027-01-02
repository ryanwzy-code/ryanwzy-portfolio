import { useDesignSystem } from '../design-system/motion/MotionContext';
import { FORMATTO_CASE_BY_LANG } from '../content/tools';
import { Card, Divider, Tag } from '../design-system/primitives/Primitives';
import { CaseShell, MediaFrame } from '../design-system/containers/Containers';
import './FormattoCaseStudy.css';

export function FormattoCaseStudy({ onClose }: { onClose?: () => void }) {
  const { lang } = useDesignSystem();
  const copy = FORMATTO_CASE_BY_LANG[lang];

  return (
    <CaseShell
      id="formatto"
      logoSrc="/assets/previews/formatto-icon.png"
      title={copy.title}
      summary={copy.subtitle}
      badges={[copy.badge, copy.statusBadge]}
      onClose={onClose}
    >
      <div className="fmt-links">
        <a
          href="https://github.com/ryanwzy-code/Formatto"
          target="_blank"
          rel="noreferrer"
          className="ds-button"
          data-variant="primary"
        >
          {copy.githubLabel} ↗
        </a>
        <a
          href="https://app.notion.com/p/445410167c6581ca9fa3c3595e25d913"
          target="_blank"
          rel="noreferrer"
          className="ds-button"
          data-variant="subtle"
        >
          {copy.docsLabel} ↗
        </a>
        <Tag>macOS Native</Tag>
        <Tag tone="subtle">SwiftUI</Tag>
        <Tag tone="subtle">APNG / WebP / GIF / MP4</Tag>
      </div>

      <MediaFrame
        src="/assets/previews/formatto.mp4"
        poster="/assets/previews/formatto.jpg"
        type="video"
        alt="Formatto macOS utility preview"
        aspect="16/9"
      />

      <Divider />

      <div className="fmt-sections">
        <section className="fmt-section">
          <h2>{copy.sections.whyTitle}</h2>
          {copy.sections.whyBody.map((p, i) => (
            <p key={i} className="fmt-prose">
              {p}
            </p>
          ))}
        </section>

        <section className="fmt-section">
          <h2>{copy.sections.problemTitle}</h2>
          <ul className="fmt-list">
            {copy.sections.problemBullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="fmt-section">
          <h2>{copy.sections.featuresTitle}</h2>
          <div className="fmt-feature-grid">
            {copy.sections.features.map((f) => (
              <Card key={f.name} className="fmt-feature-card">
                <h3>{f.name}</h3>
                <p className="ds-muted">{f.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="fmt-section">
          <h2>{copy.sections.designTitle}</h2>
          <ul className="fmt-list">
            {copy.sections.designBullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="fmt-section">
          <h2>{copy.sections.aiWorkflowTitle}</h2>
          {copy.sections.aiWorkflowBody.map((p, i) => (
            <p key={i} className="fmt-prose">
              {p}
            </p>
          ))}
        </section>

        <section className="fmt-section">
          <h2>{copy.sections.tradeoffsTitle}</h2>
          <ul className="fmt-list">
            {copy.sections.tradeoffsBullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </CaseShell>
  );
}
