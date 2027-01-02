import { useEffect, useMemo, useRef, useState } from 'react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import {
  getContrastRatio,
  MODE_BASE_COLORS,
  normalizeHex,
  resolveThemeElements,
  THEME_IDS,
  THEME_REGISTRY,
  type CardEdgeStyle,
  type ThemeId,
} from '../design-system/themes/registry';
import {
  STYLE_IDS,
  STYLE_REGISTRY,
  Z_INDEX_LADDER,
  type StyleId,
} from '../design-system/themes/styles';
import { Badge, Button, Card, Tag } from '../design-system/primitives/Primitives';
import {
  CaseShell,
  DeviceStage,
  MediaFrame,
  MediaGrid,
  ProjectTile,
  ReelStage,
  SectionHeader,
} from '../design-system/containers/Containers';
import {
  MediaWidget,
  StatWidget,
  WidgetGrid,
  WidgetShell,
} from '../design-system/containers/Widgets';
import {
  ChapterReel,
  ComparisonSplit,
  ShowcaseGallery,
} from '../design-system/containers/CaseCarriers';
import { ComponentIndexBar } from './ComponentIndexBar';
import { ThemeStyleMatrix } from './ThemeStyleMatrix';
import {
  PORTFOLIO_ADRS,
  PORTFOLIO_PATTERNS,
  STUDIO_DOC_NAV,
  type StudioDocChapter,
} from './studioDocs';
import { BEZIER_TOKENS } from '../design-system/motion/tokens';
import { NOTION_CMS } from '../content/cases';
import { TOKEN_LAYERS } from '../content/profile';
import './StudioWorkbench.css';

const EDGE_STYLES: CardEdgeStyle[] = ['crisp', 'hairline', 'accent'];
const AA_THRESHOLD = 4.5;

type EditorLayerTab = 'layer1' | 'layer2' | 'layer3';

const SANS_PRESETS = [
  {
    id: 'inter',
    label: 'Inter / SF Sans',
    value: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif",
  },
  {
    id: 'system',
    label: 'Apple System',
    value: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'PingFang SC', sans-serif",
  },
  {
    id: 'serif',
    label: 'Editorial Serif',
    value: "'Iowan Old Style', 'Palatino Linotype', 'Songti SC', Georgia, serif",
  },
  {
    id: 'grotesk',
    label: 'Helvetica Grotesk',
    value: "'Helvetica Neue', Helvetica, Arial, 'PingFang SC', sans-serif",
  },
] as const;

const MONO_PRESETS = [
  {
    id: 'jetbrains',
    label: 'JetBrains Mono',
    value: "'JetBrains Mono', 'SF Mono', ui-monospace, Menlo, monospace",
  },
  {
    id: 'geist',
    label: 'Geist Mono',
    value: "'Geist Mono', 'SF Mono', ui-monospace, Menlo, monospace",
  },
  {
    id: 'ibm-plex',
    label: 'IBM Plex Mono',
    value: "'IBM Plex Mono', 'SF Mono', ui-monospace, Menlo, monospace",
  },
  {
    id: 'space-mono',
    label: 'Space Mono',
    value: "'Space Mono', 'SF Mono', ui-monospace, Menlo, monospace",
  },
  {
    id: 'fira-code',
    label: 'Fira Code',
    value: "'Fira Code', 'SF Mono', ui-monospace, Menlo, monospace",
  },
  {
    id: 'roboto-mono',
    label: 'Roboto Mono',
    value: "'Roboto Mono', 'SF Mono', ui-monospace, Menlo, monospace",
  },
  {
    id: 'sfmono',
    label: 'SF Mono (Apple)',
    value: "'SF Mono', ui-monospace, Menlo, Monaco, monospace",
  },
  {
    id: 'system-mono',
    label: 'System Mono',
    value: "ui-monospace, 'Cascadia Code', Consolas, monospace",
  },
] as const;

interface Layer1State {
  fontSans: string;
  fontMono: string;
  textBasePx: number;
  spaceBasePx: number;
  radiusSmPx: number;
  radiusMdPx: number;
  durationFastMs: number;
  durationBaseMs: number;
}

interface Layer3State {
  /* Typography attributes */
  displayWeight: number;
  displayLeading: number;
  displayTrackingEm: number;
  headingSizePx: number;
  headingWeight: number;
  headingLeading: number;
  headingTrackingEm: number;
  titleSizePx: number;
  titleWeight: number;
  titleLeading: number;
  bodySizePx: number;
  bodyWeight: number;
  bodyLeading: number;
  captionSizePx: number;
  monoTrackingEm: number;
  /* Component geometry */
  cardPaddingPx: number;
  controlRadiusPx: number;
  badgeRadiusPx: number;
  tagRadiusPx: number;
  tagPaddingXPx: number;
  frameRadiusPx: number;
  casePaddingPx: number;
  gridGapPx: number;
  widgetGapPx: number;
  widgetPaddingPx: number;
}

const DEFAULT_LAYER1: Layer1State = {
  fontSans: SANS_PRESETS[0].value,
  fontMono: MONO_PRESETS[0].value,
  textBasePx: 16,
  spaceBasePx: 24,
  radiusSmPx: 6,
  radiusMdPx: 12,
  durationFastMs: 200,
  durationBaseMs: 340,
};

const DEFAULT_LAYER3: Layer3State = {
  displayWeight: 600,
  displayLeading: 1.12,
  displayTrackingEm: -0.03,
  headingSizePx: 24,
  headingWeight: 600,
  headingLeading: 1.24,
  headingTrackingEm: -0.02,
  titleSizePx: 18,
  titleWeight: 600,
  titleLeading: 1.3,
  bodySizePx: 16,
  bodyWeight: 400,
  bodyLeading: 1.55,
  captionSizePx: 14,
  monoTrackingEm: 0.04,
  cardPaddingPx: 24,
  controlRadiusPx: 6,
  badgeRadiusPx: 6,
  tagRadiusPx: 999,
  tagPaddingXPx: 10,
  frameRadiusPx: 12,
  casePaddingPx: 32,
  gridGapPx: 16,
  widgetGapPx: 16,
  widgetPaddingPx: 20,
};

function parsePx(val: string, fallback: number): number {
  const trimmed = val.trim();
  if (trimmed.endsWith('rem')) {
    const n = parseFloat(trimmed);
    return Number.isFinite(n) ? Math.round(n * 16) : fallback;
  }
  const n = parseFloat(trimmed);
  return Number.isFinite(n) ? n : fallback;
}

function parseMs(val: string, fallback: number): number {
  const match = val.match(/(\d+(?:\.\d+)?)ms/);
  if (match) return Math.round(parseFloat(match[1]));
  const n = parseFloat(val);
  return Number.isFinite(n) ? Math.round(n) : fallback;
}

function readLiveLayer1(): Layer1State {
  if (typeof window === 'undefined') return DEFAULT_LAYER1;
  const cs = window.getComputedStyle(document.documentElement);
  const get = (prop: string) => cs.getPropertyValue(prop).trim();
  return {
    fontSans: get('--raw-font-sans') || DEFAULT_LAYER1.fontSans,
    fontMono: get('--raw-font-mono') || DEFAULT_LAYER1.fontMono,
    textBasePx: parsePx(get('--raw-text-base'), DEFAULT_LAYER1.textBasePx),
    spaceBasePx: parsePx(get('--raw-space-5'), DEFAULT_LAYER1.spaceBasePx),
    radiusSmPx: parsePx(get('--raw-radius-sm'), DEFAULT_LAYER1.radiusSmPx),
    radiusMdPx: parsePx(get('--raw-radius-md'), DEFAULT_LAYER1.radiusMdPx),
    durationFastMs: parseMs(get('--raw-duration-fast'), DEFAULT_LAYER1.durationFastMs),
    durationBaseMs: parseMs(get('--raw-duration-base'), DEFAULT_LAYER1.durationBaseMs),
  };
}

function readLiveLayer3(): Layer3State {
  if (typeof window === 'undefined') return DEFAULT_LAYER3;
  const cs = window.getComputedStyle(document.documentElement);
  const get = (prop: string) => cs.getPropertyValue(prop).trim();
  const num = (prop: string, fb: number) => {
    const n = parseFloat(get(prop));
    return Number.isFinite(n) ? n : fb;
  };
  return {
    displayWeight: num('--type-display-weight', DEFAULT_LAYER3.displayWeight),
    displayLeading: num('--type-display-leading', DEFAULT_LAYER3.displayLeading),
    displayTrackingEm: num('--type-display-tracking', DEFAULT_LAYER3.displayTrackingEm),
    headingSizePx: parsePx(get('--type-heading-size'), DEFAULT_LAYER3.headingSizePx),
    headingWeight: num('--type-heading-weight', DEFAULT_LAYER3.headingWeight),
    headingLeading: num('--type-heading-leading', DEFAULT_LAYER3.headingLeading),
    headingTrackingEm: num('--type-heading-tracking', DEFAULT_LAYER3.headingTrackingEm),
    titleSizePx: parsePx(get('--type-title-size'), DEFAULT_LAYER3.titleSizePx),
    titleWeight: num('--type-title-weight', DEFAULT_LAYER3.titleWeight),
    titleLeading: num('--type-title-leading', DEFAULT_LAYER3.titleLeading),
    bodySizePx: parsePx(get('--type-body-size'), DEFAULT_LAYER3.bodySizePx),
    bodyWeight: num('--type-body-weight', DEFAULT_LAYER3.bodyWeight),
    bodyLeading: num('--type-body-leading', DEFAULT_LAYER3.bodyLeading),
    captionSizePx: parsePx(get('--type-caption-size'), DEFAULT_LAYER3.captionSizePx),
    monoTrackingEm: num('--type-mono-tracking', DEFAULT_LAYER3.monoTrackingEm),
    cardPaddingPx: parsePx(get('--card-padding'), DEFAULT_LAYER3.cardPaddingPx),
    controlRadiusPx: parsePx(get('--control-radius'), DEFAULT_LAYER3.controlRadiusPx),
    badgeRadiusPx: parsePx(get('--badge-radius'), DEFAULT_LAYER3.badgeRadiusPx),
    tagRadiusPx: parsePx(get('--tag-radius'), DEFAULT_LAYER3.tagRadiusPx),
    tagPaddingXPx: parsePx(get('--tag-padding-x'), DEFAULT_LAYER3.tagPaddingXPx),
    frameRadiusPx: parsePx(get('--frame-radius'), DEFAULT_LAYER3.frameRadiusPx),
    casePaddingPx: parsePx(get('--case-padding'), DEFAULT_LAYER3.casePaddingPx),
    gridGapPx: parsePx(get('--grid-gap'), DEFAULT_LAYER3.gridGapPx),
    widgetGapPx: parsePx(get('--widget-gap'), DEFAULT_LAYER3.widgetGapPx),
    widgetPaddingPx: parsePx(get('--widget-padding'), DEFAULT_LAYER3.widgetPaddingPx),
  };
}

function HexColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  const [draft, setDraft] = useState(value);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    setDraft(value);
    setInvalid(false);
  }, [value]);

  const handleTextChange = (raw: string) => {
    setDraft(raw);
    const parsed = normalizeHex(raw);
    if (parsed) {
      setInvalid(false);
      onChange(parsed);
    } else {
      setInvalid(true);
    }
  };

  return (
    <div className={`studio-color-field ${invalid ? 'is-invalid' : ''}`}>
      <span className="studio-color-label">{label}</span>
      <div className="studio-color-inputs">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} color picker`}
        />
        <input
          type="text"
          className="studio-hex-input"
          value={draft}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={() => {
            setDraft(value);
            setInvalid(false);
          }}
          placeholder="Paste hex"
          spellCheck={false}
          aria-label={`${label} hex value`}
        />
      </div>
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  unit = 'px',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (next: number) => void;
}) {
  return (
    <label className="studio-slider-field">
      <div className="studio-slider-head">
        <span>{label}</span>
        <strong>
          {value}
          {unit}
        </strong>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="studio-range"
      />
    </label>
  );
}

export function StudioWorkbench() {
  const {
    mode,
    setMode,
    theme,
    setTheme,
    style,
    setStyle,
    chamferSize,
    setChamferSize,
    chamferRoundness,
    setChamferRoundness,
    overrides,
    setOverride,
    resetOverrides,
  } = useDesignSystem();

  const [activeChapter, setActiveChapter] = useState<StudioDocChapter>('overview');
  const [showTokenLab, setShowTokenLab] = useState(true);
  const [editorTab, setEditorTab] = useState<EditorLayerTab>('layer2');
  const [layer1, setLayer1] = useState<Layer1State>(readLiveLayer1);
  const [layer3, setLayer3] = useState<Layer3State>(readLiveLayer3);
  const [copied, setCopied] = useState<'css' | 'json' | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveResult, setSaveResult] = useState<{ ok: boolean; output: string } | null>(null);
  const canvasScrollRef = useRef<HTMLElement | null>(null);

  const selectChapter = (chapter: StudioDocChapter) => {
    setActiveChapter(chapter);
    canvasScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToStudioSection = (sectionId: string) => {
    setActiveChapter('components');
    window.requestAnimationFrame(() => {
      const container = canvasScrollRef.current;
      const target = container?.querySelector<HTMLElement>(`#${sectionId}`);
      if (container && target) {
        container.scrollTo({ top: target.offsetTop - 12, behavior: 'smooth' });
      }
    });
  };

  const baseElements = useMemo(() => resolveThemeElements(theme, mode), [theme, mode]);

  const effective = useMemo(
    () => ({
      accent: overrides.accent ?? baseElements.accent,
      accentHover: overrides.accentHover ?? overrides.accent ?? baseElements.accentHover,
      accentText: overrides.accentText ?? baseElements.accentText,
      surfaceTint: overrides.surfaceTint ?? baseElements.surfaceTint,
      surfaceRaised: overrides.surfaceRaised ?? baseElements.surfaceRaised,
      surfaceSubtle: overrides.surfaceSubtle ?? baseElements.surfaceSubtle,
      borderSubtle: overrides.borderSubtle ?? baseElements.borderSubtle,
      borderStrong: overrides.borderStrong ?? baseElements.borderStrong,
      cardRadius: overrides.cardRadius ?? baseElements.cardRadius,
      cardEdgeStyle: overrides.cardEdgeStyle ?? baseElements.cardEdgeStyle,
    }),
    [overrides, baseElements]
  );

  // Live preview Layer 1 tokens on :root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--raw-font-sans', layer1.fontSans);
    root.style.setProperty('--raw-font-mono', layer1.fontMono);
    root.style.setProperty('--raw-text-base', `${layer1.textBasePx / 16}rem`);
    root.style.setProperty('--raw-space-5', `${layer1.spaceBasePx / 16}rem`);
    root.style.setProperty('--raw-radius-sm', `${layer1.radiusSmPx}px`);
    root.style.setProperty('--raw-radius-md', `${layer1.radiusMdPx}px`);
    root.style.setProperty(
      '--raw-duration-fast',
      `calc(${layer1.durationFastMs}ms * var(--motion-speed-scale))`
    );
    root.style.setProperty(
      '--raw-duration-base',
      `calc(${layer1.durationBaseMs}ms * var(--motion-speed-scale))`
    );
  }, [layer1]);

  // Live preview Layer 3 typography + component tokens on :root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--type-display-weight', String(layer3.displayWeight));
    root.style.setProperty('--type-display-leading', String(layer3.displayLeading));
    root.style.setProperty('--type-display-tracking', `${layer3.displayTrackingEm}em`);
    root.style.setProperty('--type-heading-size', `${layer3.headingSizePx}px`);
    root.style.setProperty('--type-heading-weight', String(layer3.headingWeight));
    root.style.setProperty('--type-heading-leading', String(layer3.headingLeading));
    root.style.setProperty('--type-heading-tracking', `${layer3.headingTrackingEm}em`);
    root.style.setProperty('--type-title-size', `${layer3.titleSizePx}px`);
    root.style.setProperty('--type-title-weight', String(layer3.titleWeight));
    root.style.setProperty('--type-title-leading', String(layer3.titleLeading));
    root.style.setProperty('--type-body-size', `${layer3.bodySizePx}px`);
    root.style.setProperty('--type-body-weight', String(layer3.bodyWeight));
    root.style.setProperty('--type-body-leading', String(layer3.bodyLeading));
    root.style.setProperty('--type-caption-size', `${layer3.captionSizePx}px`);
    root.style.setProperty('--type-mono-tracking', `${layer3.monoTrackingEm}em`);

    root.style.setProperty('--card-padding', `${layer3.cardPaddingPx}px`);
    root.style.setProperty('--control-radius', `${layer3.controlRadiusPx}px`);
    root.style.setProperty('--badge-radius', `${layer3.badgeRadiusPx}px`);
    root.style.setProperty('--tag-radius', `${layer3.tagRadiusPx}px`);
    root.style.setProperty('--tag-padding-x', `${layer3.tagPaddingXPx}px`);
    root.style.setProperty('--frame-radius', `${layer3.frameRadiusPx}px`);
    root.style.setProperty('--case-padding', `${layer3.casePaddingPx}px`);
    root.style.setProperty('--grid-gap', `${layer3.gridGapPx}px`);
    root.style.setProperty('--widget-gap', `${layer3.widgetGapPx}px`);
    root.style.setProperty('--widget-padding', `${layer3.widgetPaddingPx}px`);
  }, [layer3]);

  const resetAllLayers = () => {
    resetOverrides();
    setLayer1(DEFAULT_LAYER1);
    setLayer3(DEFAULT_LAYER3);
    setSaveResult(null);
    const root = document.documentElement;
    [
      '--raw-font-sans',
      '--raw-font-mono',
      '--raw-text-base',
      '--raw-space-5',
      '--raw-radius-sm',
      '--raw-radius-md',
      '--raw-duration-fast',
      '--raw-duration-base',
      '--type-display-weight',
      '--type-display-leading',
      '--type-display-tracking',
      '--type-heading-size',
      '--type-heading-weight',
      '--type-heading-leading',
      '--type-heading-tracking',
      '--type-title-size',
      '--type-title-weight',
      '--type-title-leading',
      '--type-body-size',
      '--type-body-weight',
      '--type-body-leading',
      '--type-caption-size',
      '--type-mono-tracking',
      '--card-padding',
      '--control-radius',
      '--badge-radius',
      '--tag-radius',
      '--tag-padding-x',
      '--frame-radius',
      '--case-padding',
      '--grid-gap',
    ].forEach((prop) => root.style.removeProperty(prop));
  };

  const liveChecks = useMemo(() => {
    const base = MODE_BASE_COLORS[mode];
    const pairs = [
      { label: 'On-Accent / Accent', fg: effective.accentText, bg: effective.accent },
      { label: 'On-Accent / Hover', fg: effective.accentText, bg: effective.accentHover },
      { label: 'Text / Page Surface', fg: base.textPrimary, bg: effective.surfaceTint },
      { label: 'Text / Raised Card', fg: base.textPrimary, bg: effective.surfaceRaised },
    ];
    return pairs.map((p) => {
      const ratio = getContrastRatio(p.fg, p.bg);
      return { ...p, ratio, pass: ratio >= AA_THRESHOLD };
    });
  }, [mode, effective]);

  const allLivePass = liveChecks.every((c) => c.pass);

  const exportCss = useMemo(
    () =>
      `/* ${THEME_REGISTRY[theme].name} (${mode}) */\n` +
      `[data-mode='${mode}'][data-theme='${theme}'] {\n` +
      `  --surface-page: ${effective.surfaceTint};\n` +
      `  --surface-raised: ${effective.surfaceRaised};\n` +
      `  --surface-subtle: ${effective.surfaceSubtle};\n` +
      `  --border-subtle: ${effective.borderSubtle};\n` +
      `  --border-strong: ${effective.borderStrong};\n` +
      `  --action-primary: ${effective.accent};\n` +
      `  --action-primary-hover: ${effective.accentHover};\n` +
      `  --action-primary-text: ${effective.accentText};\n` +
      `  --card-radius: ${effective.cardRadius};\n` +
      `}`,
    [mode, theme, effective]
  );

  const handleCopy = async (kind: 'css' | 'json') => {
    const text =
      kind === 'json'
        ? JSON.stringify({ theme, mode, layer1, layer2: effective, layer3 }, null, 2)
        : exportCss;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  const handleSaveLayer2 = async () => {
    setSaving(true);
    setSaveResult(null);
    try {
      const res = await fetch('/__studio/save-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme,
          mode,
          levers: effective,
        }),
      });
      const data = (await res.json()) as { ok: boolean; saved?: boolean; output: string };
      setSaveResult({ ok: data.ok, output: data.output.trim() });
      if (data.saved) resetOverrides();
    } catch (err) {
      setSaveResult({
        ok: false,
        output: err instanceof Error ? err.message : 'Save failed',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveLayer1And3 = async () => {
    setSaving(true);
    setSaveResult(null);
    try {
      const res = await fetch('/__studio/save-layers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          layer1: {
            '--raw-font-sans': layer1.fontSans,
            '--raw-font-mono': layer1.fontMono,
            '--raw-text-base': `${layer1.textBasePx / 16}rem`,
            '--raw-space-5': `${layer1.spaceBasePx / 16}rem`,
            '--raw-radius-sm': `${layer1.radiusSmPx}px`,
            '--raw-radius-md': `${layer1.radiusMdPx}px`,
            '--raw-duration-fast': `calc(${layer1.durationFastMs}ms * var(--motion-speed-scale))`,
            '--raw-duration-base': `calc(${layer1.durationBaseMs}ms * var(--motion-speed-scale))`,
          },
          layer3: {
            '--type-display-weight': String(layer3.displayWeight),
            '--type-display-leading': String(layer3.displayLeading),
            '--type-display-tracking': `${layer3.displayTrackingEm}em`,
            '--type-heading-size': `${layer3.headingSizePx}px`,
            '--type-heading-weight': String(layer3.headingWeight),
            '--type-heading-leading': String(layer3.headingLeading),
            '--type-heading-tracking': `${layer3.headingTrackingEm}em`,
            '--type-title-size': `${layer3.titleSizePx}px`,
            '--type-title-weight': String(layer3.titleWeight),
            '--type-title-leading': String(layer3.titleLeading),
            '--type-body-size': `${layer3.bodySizePx}px`,
            '--type-body-weight': String(layer3.bodyWeight),
            '--type-body-leading': String(layer3.bodyLeading),
            '--type-caption-size': `${layer3.captionSizePx}px`,
            '--type-mono-tracking': `${layer3.monoTrackingEm}em`,
            '--card-padding': `${layer3.cardPaddingPx}px`,
            '--control-radius': `${layer3.controlRadiusPx}px`,
            '--badge-radius': `${layer3.badgeRadiusPx}px`,
            '--tag-radius': `${layer3.tagRadiusPx}px`,
            '--tag-padding-x': `${layer3.tagPaddingXPx}px`,
            '--frame-radius': `${layer3.frameRadiusPx}px`,
            '--case-padding': `${layer3.casePaddingPx}px`,
            '--grid-gap': `${layer3.gridGapPx}px`,
            '--widget-gap': `${layer3.widgetGapPx}px`,
            '--widget-padding': `${layer3.widgetPaddingPx}px`,
          },
        }),
      });
      const data = (await res.json()) as { ok: boolean; output: string };
      setSaveResult({ ok: data.ok, output: data.output.trim() });
    } catch (err) {
      setSaveResult({
        ok: false,
        output: err instanceof Error ? err.message : 'Save failed',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="studio-docs-shell" data-lab-open={String(showTokenLab)}>
      {/* TOP DOCS BAR (Atom63-style Chapter Nav + Token Lab Toggle) */}
      <div className="studio-docs-topbar">
        <nav className="studio-docs-nav" aria-label="Design system documentation chapters">
          {STUDIO_DOC_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className="studio-docs-tab"
              data-active={activeChapter === item.id || undefined}
              onClick={() => selectChapter(item.id)}
            >
              <span className="studio-docs-tab-idx">{item.index}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <Button
          variant={showTokenLab ? 'primary' : 'subtle'}
          onClick={() => setShowTokenLab((v) => !v)}
        >
          {showTokenLab ? 'Hide Token Lab' : 'Open Token Lab'}
        </Button>
      </div>

      <div className="studio-workbench" data-lab-open={String(showTokenLab)}>
      {/* LEFT: Independently scrollable 3-Layer Inspector (L1 Raw / L2 Theme / L3 Comp) */}
      {showTokenLab && (
      <aside className="studio-sidebar" aria-label="3-Layer Token Inspector">
        <div className="studio-sidebar-top">
          <div className="studio-panel-head">
            <div>
              <strong className="studio-panel-title">3-Layer Token Editor</strong>
              <span className="studio-panel-sub">
                {THEME_REGISTRY[theme].name} · {mode}
              </span>
            </div>
            <Button variant="ghost" onClick={resetAllLayers}>
              Reset All
            </Button>
          </div>

          <div className="studio-layer-tabs" role="tablist" aria-label="Token layers">
            <Button
              variant={editorTab === 'layer1' ? 'primary' : 'subtle'}
              onClick={() => setEditorTab('layer1')}
            >
              L1 Raw
            </Button>
            <Button
              variant={editorTab === 'layer2' ? 'primary' : 'subtle'}
              onClick={() => setEditorTab('layer2')}
            >
              L2 Theme
            </Button>
            <Button
              variant={editorTab === 'layer3' ? 'primary' : 'subtle'}
              onClick={() => setEditorTab('layer3')}
            >
              L3 Comp
            </Button>
          </div>
        </div>

        <div className="studio-sidebar-scroll">
          {/* LAYER 1: RAW TOKENS */}
          {editorTab === 'layer1' && (
            <>
              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">01 · Font Families (raw.css)</span>
                <label className="studio-select-field">
                  <span>--raw-font-sans</span>
                  <select
                    className="studio-select"
                    value={layer1.fontSans}
                    onChange={(e) => setLayer1((s) => ({ ...s, fontSans: e.target.value }))}
                  >
                    {SANS_PRESETS.map((p) => (
                      <option key={p.id} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="studio-select-field">
                  <span>--raw-font-mono</span>
                  <select
                    className="studio-select"
                    value={layer1.fontMono}
                    onChange={(e) => setLayer1((s) => ({ ...s, fontMono: e.target.value }))}
                  >
                    {MONO_PRESETS.map((p) => (
                      <option key={p.id} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </label>
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">02 · Global Scale</span>
                <SliderField
                  label="--raw-text-base"
                  value={layer1.textBasePx}
                  min={14}
                  max={19}
                  step={1}
                  onChange={(v) => setLayer1((s) => ({ ...s, textBasePx: v }))}
                />
                <SliderField
                  label="--raw-space-5"
                  value={layer1.spaceBasePx}
                  min={16}
                  max={36}
                  step={2}
                  onChange={(v) => setLayer1((s) => ({ ...s, spaceBasePx: v }))}
                />
                <SliderField
                  label="--raw-radius-sm"
                  value={layer1.radiusSmPx}
                  min={0}
                  max={16}
                  step={1}
                  onChange={(v) => setLayer1((s) => ({ ...s, radiusSmPx: v }))}
                />
                <SliderField
                  label="--raw-radius-md"
                  value={layer1.radiusMdPx}
                  min={0}
                  max={24}
                  step={2}
                  onChange={(v) => setLayer1((s) => ({ ...s, radiusMdPx: v }))}
                />
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">03 · Motion Timing</span>
                <SliderField
                  label="--raw-duration-fast"
                  value={layer1.durationFastMs}
                  min={100}
                  max={360}
                  step={20}
                  unit="ms"
                  onChange={(v) => setLayer1((s) => ({ ...s, durationFastMs: v }))}
                />
                <SliderField
                  label="--raw-duration-base"
                  value={layer1.durationBaseMs}
                  min={200}
                  max={600}
                  step={20}
                  unit="ms"
                  onChange={(v) => setLayer1((s) => ({ ...s, durationBaseMs: v }))}
                />
              </section>
            </>
          )}

          {/* LAYER 2: SEMANTIC THEME */}
          {editorTab === 'layer2' && (
            <>
              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">01 · Theme &amp; Mode</span>
                <div className="studio-btn-row">
                  <Button
                    variant={mode === 'dark' ? 'primary' : 'subtle'}
                    onClick={() => {
                      resetOverrides();
                      setMode('dark');
                    }}
                  >
                    Dark
                  </Button>
                  <Button
                    variant={mode === 'light' ? 'primary' : 'subtle'}
                    onClick={() => {
                      resetOverrides();
                      setMode('light');
                    }}
                  >
                    Light
                  </Button>
                </div>
                <div className="studio-theme-list">
                  {THEME_IDS.map((id: ThemeId) => (
                    <Button
                      key={id}
                      variant={theme === id ? 'primary' : 'subtle'}
                      onClick={() => {
                        resetOverrides();
                        setSaveResult(null);
                        setTheme(id);
                      }}
                    >
                      {THEME_REGISTRY[id].name}
                    </Button>
                  ))}
                </div>
                <p className="studio-hint">{THEME_REGISTRY[theme].tagline}</p>
                <div className="studio-theme-list">
                  {STYLE_IDS.map((sid: StyleId) => (
                    <Button
                      key={sid}
                      variant={style === sid ? 'primary' : 'subtle'}
                      onClick={() => setStyle(sid)}
                    >
                      {STYLE_REGISTRY[sid].name}
                    </Button>
                  ))}
                </div>
                <p className="studio-hint">{STYLE_REGISTRY[style].tagline}</p>
                {style === 'chamfer' && (
                  <>
                    <SliderField
                      label="Chamfer"
                      value={chamferSize}
                      min={0}
                      max={56}
                      step={1}
                      onChange={setChamferSize}
                    />
                    <SliderField
                      label="Round Corners"
                      value={chamferRoundness}
                      min={0}
                      max={80}
                      step={1}
                      onChange={setChamferRoundness}
                    />
                  </>
                )}
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">02 · Neutral Hierarchy</span>
                <div className="studio-color-row">
                  <HexColorInput
                    label="Page Surface"
                    value={effective.surfaceTint}
                    onChange={(hex) => setOverride('surfaceTint', hex)}
                  />
                  <HexColorInput
                    label="Raised Card"
                    value={effective.surfaceRaised}
                    onChange={(hex) => setOverride('surfaceRaised', hex)}
                  />
                  <HexColorInput
                    label="Subtle Fill"
                    value={effective.surfaceSubtle}
                    onChange={(hex) => setOverride('surfaceSubtle', hex)}
                  />
                  <HexColorInput
                    label="Border Subtle"
                    value={effective.borderSubtle}
                    onChange={(hex) => setOverride('borderSubtle', hex)}
                  />
                  <HexColorInput
                    label="Border Strong"
                    value={effective.borderStrong}
                    onChange={(hex) => setOverride('borderStrong', hex)}
                  />
                </div>
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">03 · Brand Highlight &amp; WCAG</span>
                <div className="studio-color-row">
                  <HexColorInput
                    label="Accent"
                    value={effective.accent}
                    onChange={(hex) => setOverride('accent', hex)}
                  />
                  <HexColorInput
                    label="Accent Hover"
                    value={effective.accentHover}
                    onChange={(hex) => setOverride('accentHover', hex)}
                  />
                  <HexColorInput
                    label="On-Accent Text"
                    value={effective.accentText}
                    onChange={(hex) => setOverride('accentText', hex)}
                  />
                </div>
                <div className={`studio-live-guardrail ${allLivePass ? 'is-pass' : 'is-fail'}`}>
                  {liveChecks.map((item) => (
                    <div key={item.label} className="studio-check-row">
                      <span>{item.label}</span>
                      <span className={`studio-ratio-pill ${item.pass ? 'is-pass' : 'is-fail'}`}>
                        {item.ratio.toFixed(2)}:1 {item.pass ? 'AA' : 'LOW'}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">04 · Card Character</span>
                <div className="studio-btn-row">
                  {EDGE_STYLES.map((edge) => (
                    <Button
                      key={edge}
                      variant={effective.cardEdgeStyle === edge ? 'primary' : 'subtle'}
                      onClick={() => setOverride('cardEdgeStyle', edge)}
                    >
                      {edge}
                    </Button>
                  ))}
                </div>
                <SliderField
                  label="--card-radius"
                  value={parsePx(effective.cardRadius, 12)}
                  min={0}
                  max={28}
                  step={2}
                  onChange={(v) => setOverride('cardRadius', `${v}px`)}
                />
              </section>
            </>
          )}

          {/* LAYER 3: COMPONENT RECIPES & TYPOGRAPHY */}
          {editorTab === 'layer3' && (
            <>
              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">01 · Typography · Display &amp; Heading</span>
                <SliderField
                  label="--type-display-weight"
                  value={layer3.displayWeight}
                  min={400}
                  max={800}
                  step={100}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, displayWeight: v }))}
                />
                <SliderField
                  label="--type-display-leading"
                  value={layer3.displayLeading}
                  min={1.0}
                  max={1.4}
                  step={0.02}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, displayLeading: v }))}
                />
                <SliderField
                  label="--type-display-tracking"
                  value={layer3.displayTrackingEm}
                  min={-0.05}
                  max={0.04}
                  step={0.005}
                  unit="em"
                  onChange={(v) => setLayer3((s) => ({ ...s, displayTrackingEm: v }))}
                />
                <SliderField
                  label="--type-heading-size"
                  value={layer3.headingSizePx}
                  min={18}
                  max={36}
                  step={1}
                  onChange={(v) => setLayer3((s) => ({ ...s, headingSizePx: v }))}
                />
                <SliderField
                  label="--type-heading-weight"
                  value={layer3.headingWeight}
                  min={400}
                  max={800}
                  step={100}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, headingWeight: v }))}
                />
                <SliderField
                  label="--type-heading-leading"
                  value={layer3.headingLeading}
                  min={1.05}
                  max={1.5}
                  step={0.02}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, headingLeading: v }))}
                />
                <SliderField
                  label="--type-heading-tracking"
                  value={layer3.headingTrackingEm}
                  min={-0.04}
                  max={0.04}
                  step={0.005}
                  unit="em"
                  onChange={(v) => setLayer3((s) => ({ ...s, headingTrackingEm: v }))}
                />
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">02 · Typography · Title, Body &amp; Mono</span>
                <SliderField
                  label="--type-title-size"
                  value={layer3.titleSizePx}
                  min={15}
                  max={24}
                  step={1}
                  onChange={(v) => setLayer3((s) => ({ ...s, titleSizePx: v }))}
                />
                <SliderField
                  label="--type-title-weight"
                  value={layer3.titleWeight}
                  min={400}
                  max={800}
                  step={100}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, titleWeight: v }))}
                />
                <SliderField
                  label="--type-title-leading"
                  value={layer3.titleLeading}
                  min={1.1}
                  max={1.6}
                  step={0.05}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, titleLeading: v }))}
                />
                <SliderField
                  label="--type-body-size"
                  value={layer3.bodySizePx}
                  min={14}
                  max={19}
                  step={1}
                  onChange={(v) => setLayer3((s) => ({ ...s, bodySizePx: v }))}
                />
                <SliderField
                  label="--type-body-weight"
                  value={layer3.bodyWeight}
                  min={300}
                  max={600}
                  step={100}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, bodyWeight: v }))}
                />
                <SliderField
                  label="--type-body-leading"
                  value={layer3.bodyLeading}
                  min={1.3}
                  max={1.9}
                  step={0.05}
                  unit=""
                  onChange={(v) => setLayer3((s) => ({ ...s, bodyLeading: v }))}
                />
                <SliderField
                  label="--type-caption-size"
                  value={layer3.captionSizePx}
                  min={11}
                  max={16}
                  step={1}
                  onChange={(v) => setLayer3((s) => ({ ...s, captionSizePx: v }))}
                />
                <SliderField
                  label="--type-mono-tracking"
                  value={layer3.monoTrackingEm}
                  min={-0.02}
                  max={0.12}
                  step={0.01}
                  unit="em"
                  onChange={(v) => setLayer3((s) => ({ ...s, monoTrackingEm: v }))}
                />
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">03 · Cards &amp; Containers</span>
                <SliderField
                  label="--card-padding"
                  value={layer3.cardPaddingPx}
                  min={12}
                  max={36}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, cardPaddingPx: v }))}
                />
                <SliderField
                  label="--frame-radius"
                  value={layer3.frameRadiusPx}
                  min={0}
                  max={28}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, frameRadiusPx: v }))}
                />
                <SliderField
                  label="--case-padding"
                  value={layer3.casePaddingPx}
                  min={16}
                  max={48}
                  step={4}
                  onChange={(v) => setLayer3((s) => ({ ...s, casePaddingPx: v }))}
                />
                <SliderField
                  label="--grid-gap"
                  value={layer3.gridGapPx}
                  min={8}
                  max={32}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, gridGapPx: v }))}
                />
                <SliderField
                  label="--widget-gap"
                  value={layer3.widgetGapPx}
                  min={8}
                  max={28}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, widgetGapPx: v }))}
                />
                <SliderField
                  label="--widget-padding"
                  value={layer3.widgetPaddingPx}
                  min={12}
                  max={32}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, widgetPaddingPx: v }))}
                />
              </section>

              <section className="studio-inspector-section">
                <span className="studio-section-eyebrow">04 · Controls, Badges &amp; Tags</span>
                <SliderField
                  label="--control-radius (Button)"
                  value={layer3.controlRadiusPx}
                  min={0}
                  max={24}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, controlRadiusPx: v }))}
                />
                <SliderField
                  label="--badge-radius"
                  value={layer3.badgeRadiusPx}
                  min={0}
                  max={24}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, badgeRadiusPx: v }))}
                />
                <SliderField
                  label="--tag-radius"
                  value={Math.min(layer3.tagRadiusPx, 24)}
                  min={0}
                  max={24}
                  step={2}
                  onChange={(v) => setLayer3((s) => ({ ...s, tagRadiusPx: v >= 24 ? 999 : v }))}
                />
                <SliderField
                  label="--tag-padding-x"
                  value={layer3.tagPaddingXPx}
                  min={6}
                  max={18}
                  step={1}
                  onChange={(v) => setLayer3((s) => ({ ...s, tagPaddingXPx: v }))}
                />
              </section>
            </>
          )}

          {saveResult && (
            <div
              className={`studio-check-result ${saveResult.ok ? 'is-pass' : 'is-fail'}`}
              role="status"
            >
              <strong>
                {saveResult.ok ? 'Saved & Passed (check:ds)' : 'Saved — Guardrail Warning'}
              </strong>
              <pre className="studio-code-preview">{saveResult.output}</pre>
            </div>
          )}
        </div>

        {/* Sticky Save Footer */}
        <div className="studio-sidebar-footer">
          {import.meta.env.DEV &&
            (editorTab === 'layer2' ? (
              <Button variant="primary" onClick={handleSaveLayer2} disabled={saving}>
                {saving ? 'Saving...' : `Save ${THEME_REGISTRY[theme].name}`}
              </Button>
            ) : (
              <Button variant="primary" onClick={handleSaveLayer1And3} disabled={saving}>
                {saving ? 'Saving...' : 'Save Layer 1 & 3'}
              </Button>
            ))}
          <Button variant="subtle" onClick={() => handleCopy('css')}>
            {copied === 'css' ? 'Copied CSS' : 'CSS'}
          </Button>
          <Button variant="subtle" onClick={() => handleCopy('json')}>
            {copied === 'json' ? 'Copied JSON' : 'JSON'}
          </Button>
        </div>
      </aside>
      )}

      {/* RIGHT: Atom63-structured Docs & Live Component Canvas */}
      <section
        ref={canvasScrollRef}
        className="studio-canvas-scroll"
        aria-label="Design system documentation and live showcase"
      >
        <div className="studio-canvas-inner">
          {/* CHAPTER 01: OVERVIEW & ARCHITECTURE DECISION RECORDS */}
          {activeChapter === 'overview' && (
            <>
              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>01 · System Architecture</Badge>
                  <h2>ryanwzy Design System</h2>
                  <p className="ds-muted">
                    An opinionated 3-layer design system built for a motion designer &amp; design
                    engineer portfolio — combining Atom63&apos;s strict token contracts with
                    adaptive video carriers, Bezier motion physics, and a Notion CMS asset pipeline.
                  </p>
                </div>

                <div className="studio-docs-grid-3">
                  {TOKEN_LAYERS.map((tl) => (
                    <Card key={tl.layer}>
                      <div className="studio-card-stack">
                        <Badge>{tl.layer}</Badge>
                        <code>{tl.file}</code>
                        <p className="ds-muted">{tl.description}</p>
                        <div className="studio-row-wrap">
                          {tl.examples.map((ex) => (
                            <Tag key={ex} tone="subtle">
                              {ex}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>Guardrail Pipeline</Badge>
                  <h2>Automated Verification Commands</h2>
                  <p className="ds-muted">
                    Every UI change is gated by zero-tolerance scripts before build.
                  </p>
                </div>
                <Card>
                  <div className="studio-cli-list">
                    <div className="studio-cli-row">
                      <code>npm run sync:themes</code>
                      <span className="ds-muted">
                        Generates semantic.css 1:1 from themes/registry.ts (4 themes × 2 modes)
                      </span>
                    </div>
                    <div className="studio-cli-row">
                      <code>npm run sync:notion</code>
                      <span className="ds-muted">
                        Syncs &amp; validates {NOTION_CMS.items.length} case assets from Notion CMS
                      </span>
                    </div>
                    <div className="studio-cli-row">
                      <code>npm run scan:usage</code>
                      <span className="ds-muted">
                        AST-scans production references for all 18 components
                      </span>
                    </div>
                    <div className="studio-cli-row">
                      <code>npm run check:ds</code>
                      <span className="ds-muted">
                        Enforces 0 raw colors, 0 --raw-* leaks, and 48 WCAG 2.1 AA contrast pairs
                      </span>
                    </div>
                  </div>
                </Card>
              </section>

              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>Decision Records</Badge>
                  <h2>Architecture Decision Records (ADRs)</h2>
                  <p className="ds-muted">
                    Why every constraint in this system exists and which script enforces it.
                  </p>
                </div>
                <div className="studio-docs-grid-2">
                  {PORTFOLIO_ADRS.map((adr) => (
                    <Card key={adr.id}>
                      <div className="studio-card-stack">
                        <div className="studio-panel-head">
                          <Badge emphasis="accent">{adr.id}</Badge>
                          <code className="ds-type-mono">{adr.enforcedBy}</code>
                        </div>
                        <h3 className="ds-type-title">{adr.title}</h3>
                        <p className="ds-muted">{adr.decision}</p>
                        <p className="ds-type-caption">{adr.why}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* CHAPTER 02: FOUNDATIONS (Color Restraint, Typography, Motion Physics) */}
          {activeChapter === 'foundations' && (
            <>
              {/* Section 1: Color Restraint & Hierarchy */}
              <section className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>01 · Color Restraint</Badge>
              <h2>Hierarchy First, Single Accent Highlight</h2>
              <p className="ds-muted">
                Neutral surfaces &amp; borders handle structural hierarchy. Only primary actions,
                active selections, and focus rings use the theme accent.
              </p>
            </div>
            <div className="studio-swatch-grid">
              <div className="studio-swatch">
                <span className="studio-swatch-chip" style={{ background: 'var(--surface-page)' }} />
                <code>--surface-page</code>
                <span className="ds-muted">Canvas</span>
              </div>
              <div className="studio-swatch">
                <span
                  className="studio-swatch-chip"
                  style={{ background: 'var(--surface-raised)' }}
                />
                <code>--surface-raised</code>
                <span className="ds-muted">Card / Panel</span>
              </div>
              <div className="studio-swatch">
                <span
                  className="studio-swatch-chip"
                  style={{ background: 'var(--surface-subtle)' }}
                />
                <code>--surface-subtle</code>
                <span className="ds-muted">Tag / Subtle CTA</span>
              </div>
              <div className="studio-swatch">
                <span
                  className="studio-swatch-chip"
                  style={{ background: 'var(--action-primary)' }}
                />
                <code>--action-primary</code>
                <span className="ds-muted">Single Highlight</span>
              </div>
            </div>
          </section>

          {/* Section 2: Typography */}
          <section className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>02 · Typography</Badge>
              <h2>Font Family, Weight, Leading &amp; Tracking</h2>
            </div>
            <Card>
              <div className="studio-type-list">
                <div className="studio-type-row">
                  <span className="studio-type-meta">
                    Display · w{layer3.displayWeight} · lh {layer3.displayLeading} · ls{' '}
                    {layer3.displayTrackingEm}em
                  </span>
                  <p className="ds-type-display">Kinetic Motion Systems</p>
                </div>
                <div className="studio-type-row">
                  <span className="studio-type-meta">
                    Heading · {layer3.headingSizePx}px · w{layer3.headingWeight} · lh{' '}
                    {layer3.headingLeading} · ls {layer3.headingTrackingEm}em
                  </span>
                  <p className="ds-type-heading">Portfolio Index &amp; Section Title</p>
                </div>
                <div className="studio-type-row">
                  <span className="studio-type-meta">
                    Title · {layer3.titleSizePx}px · w{layer3.titleWeight} · lh{' '}
                    {layer3.titleLeading}
                  </span>
                  <p className="ds-type-title">Project Card &amp; Case Study Title</p>
                </div>
                <div className="studio-type-row">
                  <span className="studio-type-meta">
                    Body · {layer3.bodySizePx}px · w{layer3.bodyWeight} · lh {layer3.bodyLeading}
                  </span>
                  <p className="ds-type-body">
                    Clean editorial paragraph copy governed by global font-family, weight, size, and
                    line-height tokens.
                  </p>
                </div>
                <div className="studio-type-row">
                  <span className="studio-type-meta">
                    Caption · {layer3.captionSizePx}px · Mono ls {layer3.monoTrackingEm}em
                  </span>
                  <p className="ds-type-caption">
                    Secondary descriptions, helper notes, and metadata subtitles.
                  </p>
                  <p className="ds-type-mono">MONO · 2026 · TOKEN SPECIMEN</p>
                </div>
              </div>
            </Card>
          </section>

          {/* Section 3: Motion & Bezier Physics (Portfolio Signature) */}
          <section className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>03 · Motion Physics</Badge>
              <h2>Paired Bezier Curves &amp; Global Speed Scale</h2>
              <p className="ds-muted">
                All UI transitions inherit named cubic-bezier curves from motion/tokens.ts and scale
                live with the AppearanceBar speed multiplier.
              </p>
            </div>
            <div className="studio-docs-grid-3">
              {Object.values(BEZIER_TOKENS).map((token) => (
                <Card key={token.id}>
                  <div className="studio-card-stack">
                    <Badge>{token.label}</Badge>
                    <code>cubic-bezier({token.curve.join(', ')})</code>
                    <span className="ds-type-mono">
                      {token.id} · {token.durationSec}s
                    </span>
                    <p className="ds-muted">{token.purpose}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
            </>
          )}

          {/* CHAPTER 04: COMPONENTS & LIVE USAGE INSPECTOR */}
          {activeChapter === 'components' && (
            <>
              <ComponentIndexBar onScrollToSection={scrollToStudioSection} />

              {/* Section 3: Core Primitives (UI Forms Only) */}
              <section id="studio-sec-primitives" className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>03 · Primitives</Badge>
              <h2>Buttons, Badges &amp; Tags (UI Variants Only)</h2>
            </div>
            <Card>
              <div className="studio-primitive-matrix">
                <div className="studio-primitive-row">
                  <span className="studio-type-meta">Button</span>
                  <div className="studio-row-wrap">
                    <Button variant="primary">Primary</Button>
                    <Button variant="subtle">Subtle</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                </div>
                <div className="studio-primitive-row">
                  <span className="studio-type-meta">Badge</span>
                  <div className="studio-row-wrap">
                    <Badge>Neutral</Badge>
                    <Badge emphasis="accent">Accent</Badge>
                  </div>
                </div>
                <div className="studio-primitive-row">
                  <span className="studio-type-meta">Tag</span>
                  <div className="studio-row-wrap">
                    <Tag tone="subtle">Subtle</Tag>
                    <Tag tone="default">Default</Tag>
                    <Tag tone="emphasis">Emphasis</Tag>
                    <Tag active count={9} onClick={() => {}}>
                      Active
                    </Tag>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Section 4: Content Containers & Carriers */}
          <section id="studio-sec-containers" className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>04 · Containers</Badge>
              <h2>Content Containers &amp; Carriers (7 Components)</h2>
            </div>

            <SectionHeader
              badge="SectionHeader"
              title="Unified Section Rhythm"
              description="Consistent Badge + Title + Subtitle + Action slot across all portfolio sections."
              action={<Button variant="subtle">Action</Button>}
            />

            <ReelStage title="ReelStage · Showreel Carrier" durationLabel="16:9 · Clean Stage" />

            <MediaGrid columns={2}>
              <ProjectTile
                title="ProjectTile · Motion Case"
                year="2025"
                category="Product Motion"
                summary="Hover for subtle zoom-in and seamless static-to-highlight video preview."
                mediaSrc="/assets/previews/tiktok.jpg"
                previewVideoSrc="/assets/previews/tiktok.mp4"
                tags={[
                  { label: 'Product', tone: 'emphasis' },
                  { label: '2D' },
                  { label: 'Branding' },
                ]}
                actionLabel="Open Case"
                onOpen={() => {}}
              />
              <ProjectTile
                title="ProjectTile · Code Tool"
                year="2026"
                category="AE Native Plugin"
                summary="Consistent tonal hierarchy across engineering tools and motion works."
                tags={[
                  { label: 'AE Plugin', tone: 'emphasis' },
                  { label: 'C++', tone: 'subtle' },
                ]}
                actionLabel="GitHub"
                href="#studio"
              />
            </MediaGrid>

            <CaseShell
              theme={theme}
              title="CaseShell · Scoped Case Study Wrapper"
              summary="Provides local data-theme scoping, brand header, and Escape / Close-to-Index behavior."
              badges={['CaseShell', `data-theme="${theme}"`]}
              onClose={() => {}}
            >
              <MediaGrid columns={2}>
                <MediaFrame
                  aspect="16/9"
                  alt="MediaFrame 16:9"
                  placeholderLabel="MediaFrame · 16:9 Video/Image"
                />
                <div className="studio-row-wrap">
                  <DeviceStage
                    width={160}
                    height={250}
                    radius={24}
                    borderStyle="accent"
                    borderWidth={2}
                    showStatusBar
                    showHomeBar
                    label="DeviceStage preview"
                  >
                    <div className="ds-media-placeholder">DeviceStage</div>
                  </DeviceStage>
                </div>
              </MediaGrid>
            </CaseShell>
          </section>

          {/* Section 5: Bento Widget System (ATOM63-style) */}
          <section id="studio-sec-widgets" className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>05 · Bento Widgets</Badge>
              <h2>WidgetGrid, WidgetShell, StatWidget &amp; MediaWidget</h2>
              <p className="ds-muted">
                4-column procedural grid with discrete spans (<code>1..4</code>), neutral surfaces (
                <code>raised</code> / <code>subtle</code>), and strict One-Edge framing.
              </p>
            </div>
            <WidgetGrid>
              <StatWidget
                colSpan={1}
                surface="raised"
                eyebrow="StatWidget · 1x1"
                value="29,387"
                meta="surface=raised"
              />
              <StatWidget
                colSpan={1}
                surface="subtle"
                eyebrow="StatWidget · 1x1"
                value="98"
                meta="surface=subtle"
              />
              <MediaWidget
                colSpan={2}
                eyebrow="MediaWidget · 2x1"
                title="Visual Carrier Slot"
                aspect="16/9"
                actionLabel="Action"
                href="#studio"
                caption="MediaFrame inside WidgetShell"
              />
              <WidgetShell
                colSpan={2}
                surface="raised"
                eyebrow="WidgetShell · 2x1"
                title="3-Zone Grouped Container"
                footer={<span>header · body · footer</span>}
              >
                <p className="ds-muted">
                  Base shell for custom widgets—enforces grid spans, One-Edge border, and neutral
                  hierarchy.
                </p>
              </WidgetShell>
              <WidgetShell
                colSpan={2}
                surface="subtle"
                eyebrow="WidgetShell · 2x1"
                title="Subtle Surface Variant"
                footer={<span>surface=subtle</span>}
              >
                <div className="studio-row-wrap">
                  <Tag tone="subtle">Subtle</Tag>
                  <Tag tone="default">Default</Tag>
                  <Tag tone="emphasis">Emphasis</Tag>
                </div>
              </WidgetShell>
            </WidgetGrid>
          </section>

          {/* Section 6: Case Study Media Carriers */}
          <section id="studio-sec-carriers" className="studio-panel-section">
            <div className="studio-panel-section-head">
              <Badge>06 · Case Carriers</Badge>
              <h2>ComparisonSplit, ShowcaseGallery &amp; ChapterReel</h2>
              <p className="ds-muted">
                Tailored Layer 3 carriers powering A/B brand comparisons, multi-GIF/3D galleries,
                and chaptered video reels across all case studies.
              </p>
            </div>

            <ComparisonSplit
              title="ComparisonSplit · A/B Direction Pair"
              leftLabel="Variant A"
              rightLabel="Variant B"
              left={{ type: 'image', label: 'Left Media Slot (16:9)' }}
              right={{ type: 'image', label: 'Right Media Slot (16:9)' }}
            />

            <ShowcaseGallery
              title="ShowcaseGallery · Multi-Asset Grid"
              description="Supports 2, 3, or 4 columns for GIF feature loops and 3D stills."
              columns={3}
              aspect="4/3"
              items={[
                { type: 'image', label: 'Asset Slot 01' },
                { type: 'image', label: 'Asset Slot 02' },
                { type: 'image', label: 'Asset Slot 03' },
              ]}
            />

            <ChapterReel
              chapters={[
                {
                  id: 'ch-1',
                  title: 'Chapter 01',
                  description: 'Multi-chapter reel switcher with paired enter/exit motion.',
                  assets: [
                    { type: 'video', label: 'Clip 01' },
                    { type: 'video', label: 'Clip 02' },
                  ],
                },
                {
                  id: 'ch-2',
                  title: 'Chapter 02',
                  description: 'Secondary chapter slot.',
                  assets: [{ type: 'video', label: 'Clip 03' }],
                },
              ]}
            />
          </section>
            </>
          )}

          {/* CHAPTER 03: THEMES & SURFACES */}
          {activeChapter === 'themes' && (
            <>
              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>03 · Orthogonal Material Axis</Badge>
                  <h2>Material &amp; Elevation Styles (data-style)</h2>
                  <p className="ds-muted">
                    Independent from color and mode: <code>data-style</code> controls elevation
                    shadows, specular rim highlights, hover/press physics, and chamfered corner
                    geometry across 8 themes × 2 modes × 3 styles = 48 verified presets.
                  </p>
                </div>
                <div className="studio-scope-grid">
                  {STYLE_IDS.map((sid) => {
                    const def = STYLE_REGISTRY[sid];
                    return (
                      <section key={sid} data-style={sid} className="studio-scoped-tile">
                        <Card>
                          <div className="studio-card-stack">
                            <div className="studio-panel-head">
                              <Badge emphasis={style === sid ? 'accent' : 'neutral'}>
                                {def.name}
                              </Badge>
                              <code>{`data-style="${sid}"`}</code>
                            </div>
                            <p className="ds-muted">{def.tagline}</p>
                            <div className="studio-row-wrap">
                              <Tag tone="emphasis">Emphasis</Tag>
                              <Tag tone="subtle">Subtle</Tag>
                            </div>
                            <div className="studio-row-wrap">
                              <Button variant="primary" onClick={() => setStyle(sid)}>
                                {style === sid ? 'Active' : `Apply ${def.name}`}
                              </Button>
                              <Button variant="subtle">Subtle</Button>
                            </div>
                          </div>
                        </Card>
                      </section>
                    );
                  })}
                </div>
              </section>

              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>03 · Elevation Ladder</Badge>
                  <h2>Semantic Z-Index Scale</h2>
                  <p className="ds-muted">
                    All stacking contexts consume semantic <code>--z-*</code> tokens from Layer 2 —
                    zero arbitrary z-index numbers inside components.
                  </p>
                </div>
                <div className="studio-docs-grid-2">
                  {Z_INDEX_LADDER.map((lvl) => (
                    <Card key={lvl.token}>
                      <div className="studio-panel-head">
                        <code className="ds-type-mono">{lvl.token}</code>
                        <Badge>{lvl.value}</Badge>
                      </div>
                      <p className="ds-muted">{lvl.role}</p>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>03 · Themes &amp; Surfaces</Badge>
                  <h2>Orthogonal Mode × Theme Scoping (Per-Project Reskin)</h2>
                  <p className="ds-muted">
                    Each case study mounts its own semantic theme locally via{' '}
                    <code>data-theme</code> while inheriting global dark/light <code>data-mode</code>
                    . Use the live 3-Layer Token Lab to edit and save directly to{' '}
                    <code>themes/registry.ts</code>.
                  </p>
                </div>
                <div className="studio-scope-grid">
                  {THEME_IDS.map((id) => (
                    <section key={id} data-theme={id} className="studio-scoped-tile">
                      <Card>
                        <div className="studio-card-stack">
                          <Badge>{THEME_REGISTRY[id].name}</Badge>
                          <code>{`<section data-theme="${id}">`}</code>
                          <div className="studio-row-wrap">
                            <Tag tone="emphasis">Emphasis</Tag>
                            <Tag tone="subtle">Subtle</Tag>
                          </div>
                          <Button variant="primary">Primary</Button>
                        </div>
                      </Card>
                    </section>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* CHAPTER 05: PATTERNS & GOVERNANCE */}
          {activeChapter === 'patterns' && (
            <>
              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>05 · Portfolio Patterns</Badge>
                  <h2>Recurring Media, Layout &amp; Content Contracts</h2>
                  <p className="ds-muted">
                    Domain-specific patterns that distinguish a motion portfolio system from a
                    generic SaaS component library.
                  </p>
                </div>
                <div className="studio-docs-grid-2">
                  {PORTFOLIO_PATTERNS.map((pat) => (
                    <Card key={pat.id}>
                      <div className="studio-card-stack">
                        <div className="studio-panel-head">
                          <Badge emphasis="accent">{pat.id}</Badge>
                          <code className="ds-type-mono">{pat.carrier}</code>
                        </div>
                        <h3 className="ds-type-title">{pat.name}</h3>
                        <p className="ds-muted">{pat.rule}</p>
                        <span className="ds-type-mono">Used in: {pat.usedIn}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="studio-panel-section">
                <div className="studio-panel-section-head">
                  <Badge>Content Governance</Badge>
                  <h2>Notion CMS Single Source of Truth</h2>
                  <p className="ds-muted">
                    {NOTION_CMS.items.length} active case media rows synced from Notion (last sync:{' '}
                    {NOTION_CMS.source.syncedAt.slice(0, 10)}).
                  </p>
                </div>
                <Card>
                  <div className="studio-card-stack">
                    <div className="studio-row-wrap">
                      <Tag tone="emphasis">{NOTION_CMS.items.length} Active Assets</Tag>
                      <Tag tone="subtle">11 Motion Cases</Tag>
                      <Tag tone="subtle">Zero Hardcoded Media Paths</Tag>
                    </div>
                    <p className="ds-muted">
                      Edit asset order, titles, or visibility in Notion, then run{' '}
                      <code>npm run sync:notion</code> to update <code>src/content/notion-cms.json</code>{' '}
                      and verify every local file path.
                    </p>
                    <a
                      href={NOTION_CMS.source.databaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ds-tile-link"
                    >
                      Open Site Case Assets CMS in Notion ↗
                    </a>
                  </div>
                </Card>
              </section>
            </>
          )}

          {/* CHAPTER 06: 9 THEMES x 3 STYLES VISUAL COMPARISON MATRIX */}
          {activeChapter === 'matrix' && <ThemeStyleMatrix />}
        </div>
      </section>
      </div>
    </div>
  );
}
