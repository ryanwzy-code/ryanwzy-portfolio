import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import {
  THEME_IDS,
  THEME_REGISTRY,
  type ThemeId,
  type ThemeMode,
} from '../design-system/themes/registry';
import { STYLE_IDS, STYLE_REGISTRY, type StyleId } from '../design-system/themes/styles';
import {
  Button,
  Card,
  Divider,
  Input,
  SegmentedControl,
  Tag,
} from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import { BrandLogo, CategorySymbol, ThemeMotif } from '../design-system/identity/Identity';
import './ThemeStyleMatrix.css';

function SpecimenBoard({
  mode,
  theme,
  style,
  compact = false,
}: {
  mode: ThemeMode;
  theme: ThemeId;
  style: StyleId;
  compact?: boolean;
}) {
  const themeDef = THEME_REGISTRY[theme];
  const styleDef = STYLE_REGISTRY[style];

  return (
    <div
      data-mode={mode}
      data-theme={theme}
      data-style={style}
      className={`mx-board ${compact ? 'is-compact' : ''}`}
    >
      {/* 1. Header & Navigation Preview */}
      <div className="mx-board-head">
        <div className="mx-board-title">
          <ThemeMotif theme={theme} size={13} />
          <strong>
            {styleDef.name} · {themeDef.name}
          </strong>
          <span className="mx-board-mode">{mode.toUpperCase()}</span>
        </div>
        <div className="mx-mini-nav" aria-hidden="true">
          <span className="mx-mini-nav-item is-active">WORK</span>
          <span className="mx-mini-nav-item">THINKING</span>
          <span className="mx-mini-nav-item">ABOUT</span>
        </div>
      </div>

      <Divider />

      {/* 2. Section Heading + Buttons */}
      <div className="mx-specimen-row">
        <div className="mx-heading-sample">
          <span className="mx-eyebrow">
            <CategorySymbol id="product" size={12} />
            01 / WORK
          </span>
          <h4>Selected Work</h4>
        </div>
        <div className="mx-btn-row">
          <Button variant="primary">Primary</Button>
          <Button variant="subtle">Subtle</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </div>

      {/* 3. Standardized Project Card */}
      <Card className="mx-project-card">
        <div className="mx-card-top">
          <div className="mx-card-brand">
            <BrandLogo id="nio" size={20} />
            <span>Firefly / NIO</span>
          </div>
          <span className="mx-meta ds-num">PRODUCT · 2025</span>
        </div>
        <p className="mx-card-summary">
          Multi-stage interactions, Lumo emotional feedback, and 3D vehicle look-dev.
        </p>
        <div className="mx-card-foot">
          <div className="mx-tag-row">
            <Tag kind="category">PRODUCT</Tag>
            <Tag kind="status" status="live">
              LIVE
            </Tag>
          </div>
          <span className="mx-link">
            View <ArrowUpRight size={13} strokeWidth={1.6} />
          </span>
        </div>
      </Card>

      {!compact && (
        <>
          {/* 4. Company Experience Row */}
          <div className="mx-exp-row">
            <BrandLogo id="tiktok" size={20} />
            <div className="mx-exp-copy">
              <strong>TikTok</strong>
              <span>SENIOR MOTION DESIGNER · 2023—2024</span>
            </div>
            <Tag kind="role">MOTION</Tag>
          </div>

          {/* 5. Input & Popover Surface */}
          <div className="mx-controls-grid">
            <Input
              aria-label={`Search specimen ${style} ${theme}`}
              placeholder="Filter projects or tags…"
              defaultValue=""
              readOnly
            />
            <div className="mx-popover-sample">
              <span className="mx-popover-label">Popover · Selected</span>
              <div className="mx-tag-row">
                <Tag active onClick={() => {}}>
                  PRODUCT
                </Tag>
                <Tag kind="tech">SWIFT</Tag>
                <Tag kind="status" status="in-progress">
                  IN PROGRESS
                </Tag>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function ThemeStyleMatrix() {
  const { mode, theme, style, setMode, setTheme, setStyle } = useDesignSystem();
  const [matrixMode, setMatrixMode] = useState<ThemeMode>(mode);
  const [matrixStyle, setMatrixStyle] = useState<StyleId>(style);

  return (
    <div className="mx-page">
      <SectionHeader
        eyebrow="06 / VISUAL COMPARISON MATRIX"
        symbol="systems"
        title="9 Themes × 3 Material Styles × Dark / Light"
        description="Every specimen below consumes the exact same shared components and semantic tokens — proving Theme (color), Style (geometry & elevation), and Mode (luminance) stay strictly independent."
        showDivider
        showThemeMotif
        action={
          <SegmentedControl
            ariaLabel="Matrix luminance mode"
            value={matrixMode}
            onChange={(m) => setMatrixMode(m)}
            options={[
              { value: 'dark', label: 'Dark Mode' },
              { value: 'light', label: 'Light Mode' },
            ]}
          />
        }
      />

      {/* Part A: Direct 3-Style Geometry & Material Comparison under current Theme */}
      <section className="mx-section">
        <div className="mx-subhead">
          <div>
            <h3>Axis B · Style Differentiation ({THEME_REGISTRY[theme].name} Theme)</h3>
            <p className="ds-muted">
              Same accent palette, three distinct physical languages: Editorial (flat &amp; hairline), Tactile (layered elevation &amp; rounded controls), Chamfer (angular 4-corner cuts &amp; technical rules).
            </p>
          </div>
          <div className="mx-quick-pills">
            {STYLE_IDS.map((s) => (
              <Tag key={s} active={style === s} onClick={() => setStyle(s)}>
                Apply {STYLE_REGISTRY[s].name}
              </Tag>
            ))}
          </div>
        </div>

        <div className="mx-three-styles">
          {STYLE_IDS.map((s) => (
            <SpecimenBoard key={s} mode={matrixMode} theme={theme} style={s} />
          ))}
        </div>
      </section>

      <Divider />

      {/* Part B: All 9 Color Themes Matrix under chosen Style & Mode */}
      <section className="mx-section">
        <div className="mx-subhead">
          <div>
            <h3>Axis A · All 9 Color Themes ({STYLE_REGISTRY[matrixStyle].name} Style)</h3>
            <p className="ds-muted">
              Click any swatch to activate that theme site-wide. Geometry stays locked to {STYLE_REGISTRY[matrixStyle].name} while only the accent tokens shift.
            </p>
          </div>
          <SegmentedControl
            ariaLabel="Preview style for 9 themes"
            value={matrixStyle}
            onChange={(s) => setMatrixStyle(s)}
            options={STYLE_IDS.map((s) => ({ value: s, label: STYLE_REGISTRY[s].name }))}
          />
        </div>

        <div className="mx-nine-grid">
          {THEME_IDS.map((t) => (
            <div key={t} className="mx-nine-cell">
              <SpecimenBoard mode={matrixMode} theme={t} style={matrixStyle} compact />
              <div className="mx-nine-actions">
                <Button
                  variant={theme === t && mode === matrixMode ? 'primary' : 'subtle'}
                  onClick={() => {
                    setMode(matrixMode);
                    setTheme(t);
                    setStyle(matrixStyle);
                  }}
                >
                  {theme === t && mode === matrixMode
                    ? `Active: ${THEME_REGISTRY[t].name}`
                    : `Use ${THEME_REGISTRY[t].name}`}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
