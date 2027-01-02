import { useState } from 'react';
import { motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import { buildChamferClipShape } from '../design-system/themes/chamferGeometry';
import { TOOL_PRODUCTS_BY_LANG } from '../content/tools';
import {
  Badge,
  Button,
  Card,
  Divider,
  SegmentedControl,
  Slider,
  Tag,
} from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import './PlaygroundPage.css';

type CurveId = keyof typeof BEZIER_TOKENS;

const PLAYGROUND_COPY = {
  en: {
    eyebrow: 'Creative Playground · Experiments & Tools',
    title: 'Playground',
    lead: 'An interactive laboratory for geometry math, motion curves, my personal design system, and independent tools built to reshape creative workflows.',
    sec1Eyebrow: '01 · Interactive Experiments',
    sec1Title: 'Play With Geometry & Motion Physics',
    chamferTitle: 'ChamferRig Web Geometry',
    chamferDesc:
      'Ported directly from ChamferRig v1.1 (ExtendScript) to CSS shape(). Drag Chamfer & Round Corners to test circular vertex fillets on 45° bevels.',
    applyGlobal: 'Apply to Entire Site (Chamfer Theme)',
    appliedGlobal: 'Active Site-Wide',
    bezierTitle: 'Bezier Curve Impulse',
    bezierDesc:
      'Compare the three motion easing curves used across this portfolio. Trigger playback to feel timing & deceleration.',
    triggerMotion: 'Trigger Impulse',
    sec2Eyebrow: '02 · Design System Playground',
    sec2Title: 'Designing the System Behind the Experience',
    sec2Desc:
      'My personal design engineering lab — 3-layer semantic tokens, 9 themes (including achromatic Mono), 3 material axes (Editorial / Tactile / Chamfer), and 144 automated WCAG AA checks. Kept here as an inspectable craft artifact rather than the protagonist of the site.',
    openLab: 'Open Full Design System Lab →',
    sec3Eyebrow: '03 · Tools & Products',
    sec3Title: 'Independent Utilities, Plugins & Scripts',
    problemLabel: 'Problem Solved',
    featuresLabel: 'Core Capabilities',
    stackLabel: 'Stack & Approach',
    useCaseLabel: 'Use Case',
    openCase: 'Read Case Study →',
    github: 'GitHub ↗',
    docs: 'Docs ↗',
  },
  zh: {
    eyebrow: '创意实验空间 · 交互与自研工具',
    title: 'Playground · 实验场',
    lead: '用于测试参数化几何、贝塞尔动效曲线、个人设计系统以及自研创作软件的互动空间。',
    sec1Eyebrow: '01 · 交互实验',
    sec1Title: '参数化几何与动效物理',
    chamferTitle: 'ChamferRig Web 实时几何',
    chamferDesc:
      '直接移植自 After Effects 脚本 ChamferRig v1.1：拖动 Chamfer 与 Round Corners，体验 8 个 135° 倒角顶点的圆弧倒圆与直边斜切。',
    applyGlobal: '同步应用到全站（Chamfer 材质）',
    appliedGlobal: '当前已全局生效',
    bezierTitle: '贝塞尔动效曲线测试',
    bezierDesc:
      '对比本网站使用的三组核心缓动曲线，点击触发以感受不同速度曲线的加减速节奏。',
    triggerMotion: '触发运动',
    sec2Eyebrow: '02 · 设计系统实验室',
    sec2Title: 'Designing the System Behind the Experience',
    sec2Desc:
      '这是我的个人设计工程实验室——包含三层语义 Token、9 套主题（含纯黑白 Mono）、3 种物理材质轴（暗房极简 / 微光立体 / 倒角工业）以及 144 组自动化 WCAG AA 对比度校验。它作为独立实验项目收纳在 Playground 中。',
    openLab: '打开完整设计系统工作台 →',
    sec3Eyebrow: '03 · 自研工具与产品',
    sec3Title: '独立桌面应用、AE 原生插件与脚本',
    problemLabel: '解决的问题',
    featuresLabel: '核心功能',
    stackLabel: '技术与制作方式',
    useCaseLabel: '使用场景',
    openCase: '查看案例拆解 →',
    github: 'GitHub ↗',
    docs: '文档 ↗',
  },
} as const;

export function PlaygroundPage() {
  const {
    lang,
    speed,
    style,
    setStyle,
    chamferSize,
    setChamferSize,
    chamferRoundness,
    setChamferRoundness,
    setView,
    setActiveCaseId,
  } = useDesignSystem();
  const copy = PLAYGROUND_COPY[lang];
  const tools = TOOL_PRODUCTS_BY_LANG[lang];

  const [curve, setCurve] = useState<CurveId>('breath');
  const [puckRight, setPuckRight] = useState(false);

  const previewClip = buildChamferClipShape(chamferSize, chamferRoundness);

  return (
    <motion.section
      className="play-page"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
    >
      <SectionHeader badge={copy.eyebrow} title={copy.title} description={copy.lead} />

      {/* 01 — INTERACTIVE EXPERIMENTS */}
      <div className="play-band">
        <div className="play-band-head">
          <span className="home-eyebrow">{copy.sec1Eyebrow}</span>
          <h2>{copy.sec1Title}</h2>
        </div>

        <div className="play-exp-grid">
          {/* Experiment A: Live ChamferRig Geometry */}
          <Card className="play-exp-card">
            <div className="play-exp-copy">
              <h3>{copy.chamferTitle}</h3>
              <p className="ds-muted">{copy.chamferDesc}</p>
            </div>

            <div className="play-chamfer-stage">
              <div
                className="play-chamfer-specimen"
                style={{ clipPath: previewClip }}
              >
                <span className="ds-num">C {chamferSize}px</span>
                <span className="ds-num">R {chamferRoundness}px</span>
              </div>
            </div>

            <div className="play-sliders">
              <Slider
                label="Chamfer"
                value={chamferSize}
                min={0}
                max={56}
                step={1}
                unit="px"
                onChange={setChamferSize}
              />
              <Slider
                label="Round Corners"
                value={chamferRoundness}
                min={0}
                max={80}
                step={1}
                unit="px"
                onChange={setChamferRoundness}
              />
            </div>

            <Button
              variant={style === 'chamfer' ? 'primary' : 'subtle'}
              onClick={() => setStyle('chamfer')}
            >
              {style === 'chamfer' ? copy.appliedGlobal : copy.applyGlobal}
            </Button>
          </Card>

          {/* Experiment B: Live Bezier Motion Curve Tester */}
          <Card className="play-exp-card">
            <div className="play-exp-copy">
              <h3>{copy.bezierTitle}</h3>
              <p className="ds-muted">{copy.bezierDesc}</p>
            </div>

            <SegmentedControl
              ariaLabel="Bezier curve preset"
              value={curve}
              onChange={setCurve}
              options={[
                { value: 'snappy', label: 'snappy' },
                { value: 'breath', label: 'breath' },
                { value: 'exit', label: 'exit' },
              ]}
            />

            <div className="play-bezier-track">
              <motion.div
                className="play-bezier-puck"
                animate={{ x: puckRight ? 'calc(100% - 44px)' : '0px' }}
                transition={scaledBezier(BEZIER_TOKENS[curve], speed)}
              />
            </div>

            <div className="play-bezier-footer">
              <span className="ds-muted ds-num">
                cubic-bezier({BEZIER_TOKENS[curve].curve.join(', ')}) ·{' '}
                {Math.round(BEZIER_TOKENS[curve].durationSec * 1000)}ms
              </span>
              <Button variant="subtle" onClick={() => setPuckRight((v) => !v)}>
                {copy.triggerMotion}
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <Divider />

      {/* 02 — DESIGN SYSTEM PLAYGROUND */}
      <div className="play-band">
        <div className="play-band-head">
          <span className="home-eyebrow">{copy.sec2Eyebrow}</span>
          <h2>{copy.sec2Title}</h2>
        </div>

        <Card className="play-ds-feature">
          <div className="play-ds-copy">
            <div className="play-ds-tags">
              <Badge emphasis="accent">Design System Lab</Badge>
              <Tag tone="subtle">3-Layer Tokens</Tag>
              <Tag tone="subtle">9 Themes · Mono</Tag>
              <Tag tone="subtle">144 AA Checks</Tag>
            </div>
            <p className="ds-muted">{copy.sec2Desc}</p>
          </div>
          <Button
            variant="primary"
            onClick={() => {
              setView('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.openLab}
          </Button>
        </Card>
      </div>

      <Divider />

      {/* 03 — TOOLS & PRODUCTS */}
      <div className="play-band">
        <div className="play-band-head">
          <span className="home-eyebrow">{copy.sec3Eyebrow}</span>
          <h2>{copy.sec3Title}</h2>
        </div>

        <div className="play-tools-list">
          {tools.map((tool) => (
            <Card key={tool.id} className="play-tool-card">
              <div className="play-tool-media">
                {tool.posterSrc && (
                  <img
                    src={tool.posterSrc}
                    alt={tool.name}
                    className="play-tool-poster"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="play-tool-body">
                <div className="play-tool-head">
                  <div className="play-tool-title-row">
                    {tool.iconSrc && (
                      <img src={tool.iconSrc} alt="" className="play-tool-icon" />
                    )}
                    <h3>{tool.name}</h3>
                    <Tag tone="emphasis">{tool.kind}</Tag>
                  </div>
                  <Badge emphasis={tool.hasCaseStudy ? 'info' : 'neutral'}>{tool.status}</Badge>
                </div>

                <p className="play-tool-tagline">{tool.tagline}</p>

                <dl className="play-tool-specs">
                  <div>
                    <dt>{copy.problemLabel}</dt>
                    <dd>{tool.problem}</dd>
                  </div>
                  <div>
                    <dt>{copy.featuresLabel}</dt>
                    <dd>{tool.features.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt>{copy.stackLabel}</dt>
                    <dd>{tool.stack}</dd>
                  </div>
                  <div>
                    <dt>{copy.useCaseLabel}</dt>
                    <dd>{tool.useCase}</dd>
                  </div>
                </dl>

                <div className="play-tool-actions">
                  {tool.hasCaseStudy && (
                    <Button
                      variant="primary"
                      onClick={() => {
                        setActiveCaseId('formatto');
                        setView('work');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      {copy.openCase}
                    </Button>
                  )}
                  <a
                    href={tool.githubHref}
                    target="_blank"
                    rel="noreferrer"
                    className="ds-button"
                    data-variant="subtle"
                  >
                    {copy.github}
                  </a>
                  {tool.docHref && (
                    <a
                      href={tool.docHref}
                      target="_blank"
                      rel="noreferrer"
                      className="ds-button"
                      data-variant="ghost"
                    >
                      {copy.docs}
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
