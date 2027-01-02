import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS } from '../design-system/motion/tokens';
import { buildChamferClipShape } from '../design-system/themes/chamferGeometry';
import {
  Button,
  Card,
  Divider,
  SegmentedControl,
  Slider,
  Tag,
} from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import { BrandLogo, CategorySymbol } from '../design-system/identity/Identity';
import {
  PLAYGROUND_CATEGORIES,
  PLAYGROUND_CATEGORY_ORDER,
  STATUS_LABELS,
  type PlaygroundCategoryId,
} from '../data/taxonomy';
import { TOOL_PRODUCTS_BY_LANG } from '../content/tools';
import './PlaygroundPage.css';

type PlaygroundFilter = 'all' | PlaygroundCategoryId;

const PLAY_COPY = {
  en: {
    eyebrow: '03 / PLAYGROUND',
    title: 'Playground',
    description: 'Experiments, tools and systems that extend the way I design and create.',
    all: 'ALL',
    expEyebrow: 'EXPERIMENTS',
    expTitle: 'Interactive Geometry & Motion Studies',
    expDesc: 'Live parameter sandboxes ported from motion rigging and UI timing curves.',
    chamferTitle: 'ChamferRig Web Geometry',
    chamferDesc:
      'Circular vertex-fillet math ported directly from ChamferRig v1.1 (ExtendScript) to CSS shape(). Drag sliders to inspect 45° bevel rounding.',
    chamferSize: 'Chamfer',
    chamferRound: 'Round Corners',
    applyChamfer: 'Apply Chamfer Style Site-Wide',
    chamferActive: 'Active Site-Wide',
    bezierTitle: 'Bezier Curve Impulse',
    bezierDesc:
      'Compare the three easing curves governing micro-interactions, entrances, and exits across this portfolio.',
    triggerMotion: 'Trigger Impulse',
    toolsEyebrow: 'TOOLS',
    toolsTitle: 'Independent Software, Plugins & Scripts',
    toolsDesc:
      'Utilities built to remove real studio friction — spanning SwiftUI macOS apps, C++ AE SDK plugins, and ExtendScript rigs.',
    problemLabel: 'PROBLEM',
    capabilitiesLabel: 'CAPABILITIES',
    stackLabel: 'STACK',
    useCaseLabel: 'USE CASE',
    readCase: 'Read Case Study',
    sysEyebrow: 'SYSTEMS',
    sysTitle: 'Designing the System Behind the Experience',
    sysDesc:
      'A personal design-engineering lab kept here as a craft artifact rather than the primary identity of the website.',
    sysCardDesc:
      'Three-layer token architecture (Raw → Semantic → Component), 9 color themes (including Mono), 3 material styles (Editorial / Tactile / Chamfer), 144 WCAG AA checks, and a live visual comparison matrix.',
    openLab: 'Open Design System Lab',
  },
  zh: {
    eyebrow: '03 / PLAYGROUND',
    title: '实验场',
    description: '通过交互实验、自研工具与个人设计系统，拓展设计与创作的边界。',
    all: '全部',
    expEyebrow: 'EXPERIMENTS',
    expTitle: '实时几何与动效曲线实验',
    expDesc: '将动态绑定数学与界面物理曲线转化为浏览器中可直接上手测试的小型沙盒。',
    chamferTitle: 'ChamferRig Web 倒角几何',
    chamferDesc:
      '从 ChamferRig v1.1（ExtendScript）移植到 CSS shape() 的 45° 斜切圆角算法，拖动滑杆实时观察几何过渡。',
    chamferSize: '倒角尺寸',
    chamferRound: '顶点圆角',
    applyChamfer: '应用到全站 Chamfer 材质',
    chamferActive: '全站已启用',
    bezierTitle: 'Bezier 动效曲线测试',
    bezierDesc: '对比全站微交互、入场呼吸与退场加速三条核心动效曲线的节奏体感。',
    triggerMotion: '触发运动',
    toolsEyebrow: 'TOOLS',
    toolsTitle: '独立软件、原生插件与脚本',
    toolsDesc: '围绕真实制作痛点构建的独立桌面应用、C++ AE 插件与参数化脚本。',
    problemLabel: '解决的问题',
    capabilitiesLabel: '核心功能',
    stackLabel: '技术实现',
    useCaseLabel: '使用场景',
    readCase: '阅读产品案例',
    sysEyebrow: 'SYSTEMS',
    sysTitle: 'Designing the System Behind the Experience',
    sysDesc: '作为独立设计实验室收纳于此，而非替代整个个人网站的内容主体。',
    sysCardDesc:
      '三层语义 Token 架构、9 套配色主题（含纯黑白 Mono）、3 种正交材质轴（Editorial / Tactile / Chamfer）、144 组 WCAG AA 对比度校验与全量对比矩阵。',
    openLab: '进入完整设计实验室',
  },
};

export function PlaygroundPage() {
  const {
    lang,
    style,
    setStyle,
    chamferSize,
    setChamferSize,
    chamferRoundness,
    setChamferRoundness,
    setView,
    setActiveCaseId,
  } = useDesignSystem();
  const copy = PLAY_COPY[lang];
  const tools = TOOL_PRODUCTS_BY_LANG[lang];

  const [filter, setFilter] = useState<PlaygroundFilter>('all');
  const [curve, setCurve] = useState<'snappy' | 'breath' | 'exit'>('breath');
  const [puckRight, setPuckRight] = useState(false);

  const previewClip = buildChamferClipShape(chamferSize, chamferRoundness);

  const openToolCase = (caseId: string) => {
    setActiveCaseId(caseId);
    setView('work');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showExperiments = filter === 'all' || filter === 'experiments';
  const showTools = filter === 'all' || filter === 'tools';
  const showSystems = filter === 'all' || filter === 'systems';

  return (
    <div className="pl-page">
      <SectionHeader
        eyebrow={copy.eyebrow}
        symbol="playground"
        title={copy.title}
        description={copy.description}
        showDivider
        showThemeMotif
      />

      <SegmentedControl
        ariaLabel="Filter playground categories"
        value={filter}
        onChange={(v) => setFilter(v)}
        options={[
          { value: 'all', label: copy.all },
          ...PLAYGROUND_CATEGORY_ORDER.map((id) => ({
            value: id,
            label: lang === 'zh' ? PLAYGROUND_CATEGORIES[id].zh : PLAYGROUND_CATEGORIES[id].en,
          })),
        ]}
      />

      {/* 01 — EXPERIMENTS */}
      {showExperiments && (
        <section className="pl-section">
          <SectionHeader
            eyebrow={copy.expEyebrow}
            symbol="experiments"
            title={copy.expTitle}
            description={copy.expDesc}
          />

          <div className="pl-exp-grid">
            <Card className="pl-exp-card">
              <div className="pl-exp-head">
                <div className="pl-exp-title-row">
                  <BrandLogo id="chamferrig" size={24} />
                  <h3>{copy.chamferTitle}</h3>
                </div>
                <p>{copy.chamferDesc}</p>
              </div>

              <div className="pl-chamfer-stage">
                <div className="pl-chamfer-specimen" style={{ clipPath: previewClip }}>
                  <span className="ds-num">C {chamferSize}px</span>
                  <span className="ds-num">R {chamferRoundness}px</span>
                </div>
              </div>

              <div className="pl-sliders">
                <Slider
                  label={copy.chamferSize}
                  value={chamferSize}
                  min={0}
                  max={48}
                  unit="px"
                  onChange={setChamferSize}
                />
                <Slider
                  label={copy.chamferRound}
                  value={chamferRoundness}
                  min={0}
                  max={64}
                  unit="px"
                  onChange={setChamferRoundness}
                />
              </div>

              <Button
                variant={style === 'chamfer' ? 'primary' : 'subtle'}
                onClick={() => setStyle('chamfer')}
              >
                {style === 'chamfer' ? copy.chamferActive : copy.applyChamfer}
              </Button>
            </Card>

            <Card className="pl-exp-card">
              <div className="pl-exp-head">
                <div className="pl-exp-title-row">
                  <span className="pl-symbol-box">
                    <CategorySymbol id="motion" size={16} />
                  </span>
                  <h3>{copy.bezierTitle}</h3>
                </div>
                <p>{copy.bezierDesc}</p>
              </div>

              <SegmentedControl
                ariaLabel="Bezier curve preset"
                value={curve}
                onChange={(v) => setCurve(v)}
                options={[
                  { value: 'snappy', label: 'snappy' },
                  { value: 'breath', label: 'breath' },
                  { value: 'exit', label: 'exit' },
                ]}
              />

              <div className="pl-bezier-track">
                <div
                  className={`pl-bezier-puck ${puckRight ? 'is-right' : ''}`}
                  data-curve={curve}
                />
              </div>

              <div className="pl-bezier-foot">
                <span className="pl-meta ds-num">
                  cubic-bezier({BEZIER_TOKENS[curve].curve.join(', ')}) ·{' '}
                  {Math.round(BEZIER_TOKENS[curve].durationSec * 1000)}ms
                </span>
                <Button variant="subtle" onClick={() => setPuckRight((v) => !v)}>
                  <Play size={13} strokeWidth={1.7} />
                  {copy.triggerMotion}
                </Button>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* 02 — TOOLS */}
      {showTools && (
        <>
          {showExperiments && <Divider />}
          <section className="pl-section">
            <SectionHeader
              eyebrow={copy.toolsEyebrow}
              symbol="tools"
              title={copy.toolsTitle}
              description={copy.toolsDesc}
            />

            <div className="pl-tools-grid">
              {tools.map((tool) => {
                const isFormatto = tool.id === 'formatto';
                return (
                  <Card key={tool.id} className="pl-tool-card">
                    <div className="pl-tool-head">
                      <BrandLogo id={tool.id} size={32} />
                      <div className="pl-tool-title-block">
                        <div className="pl-tool-title-row">
                          <h3>{tool.name}</h3>
                          <Tag
                            kind="status"
                            status={isFormatto ? 'in-progress' : 'experimental'}
                          >
                            {isFormatto
                              ? lang === 'zh'
                                ? STATUS_LABELS['in-progress'].zh
                                : STATUS_LABELS['in-progress'].en
                              : lang === 'zh'
                                ? STATUS_LABELS.experimental.zh
                                : STATUS_LABELS.experimental.en}
                          </Tag>
                        </div>
                        <span className="pl-meta">{tool.kind}</span>
                      </div>
                    </div>

                    <p className="pl-tool-tagline">{tool.tagline}</p>

                    <dl className="pl-tool-spec">
                      <div>
                        <dt>{copy.problemLabel}</dt>
                        <dd>{tool.problem}</dd>
                      </div>
                      <div>
                        <dt>{copy.capabilitiesLabel}</dt>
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

                    <div className="pl-tool-actions">
                      {tool.hasCaseStudy && (
                        <Button variant="primary" onClick={() => openToolCase(tool.id)}>
                          {copy.readCase}
                          <ArrowUpRight size={14} strokeWidth={1.6} />
                        </Button>
                      )}
                      {tool.githubHref && (
                        <a
                          href={tool.githubHref}
                          target="_blank"
                          rel="noreferrer"
                          className="ds-button"
                          data-variant="subtle"
                        >
                          GitHub <ExternalLink size={12} strokeWidth={1.6} />
                        </a>
                      )}
                      {tool.docHref && (
                        <a
                          href={tool.docHref}
                          target="_blank"
                          rel="noreferrer"
                          className="ds-button"
                          data-variant="ghost"
                        >
                          Docs <ExternalLink size={12} strokeWidth={1.6} />
                        </a>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* 03 — SYSTEMS */}
      {showSystems && (
        <>
          {(showExperiments || showTools) && <Divider />}
          <section className="pl-section">
            <SectionHeader
              eyebrow={copy.sysEyebrow}
              symbol="systems"
              title={copy.sysTitle}
              description={copy.sysDesc}
            />

            <Card className="pl-system-card">
              <div className="pl-system-copy">
                <div className="pl-system-tags">
                  <Tag kind="category">SYSTEMS</Tag>
                  <Tag kind="tech">3-LAYER TOKENS</Tag>
                  <Tag kind="tech">9 THEMES × 3 STYLES</Tag>
                  <Tag kind="status" status="live">
                    {lang === 'zh' ? STATUS_LABELS.live.zh : STATUS_LABELS.live.en}
                  </Tag>
                </div>
                <p>{copy.sysCardDesc}</p>
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setView('studio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {copy.openLab}
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </Button>
            </Card>
          </section>
        </>
      )}
    </div>
  );
}
