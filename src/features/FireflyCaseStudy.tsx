import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import {
  DEFAULT_SCENE_STAGE,
  FIREFLY_CASE_META,
  FIREFLY_CATEGORIES,
  FIREFLY_SCENES,
  type FireflyCategoryId,
  type FireflyStageStore,
  type SceneStageConfig,
  type StageBorderStyle,
  type StageFit,
} from '../content/firefly';
import savedStageConfig from '../content/firefly-stage-config.json';
import { Badge, Button, Card } from '../design-system/primitives/Primitives';
import { CaseShell, DeviceStage } from '../design-system/containers/Containers';
import './FireflyCaseStudy.css';

const BORDER_STYLES: StageBorderStyle[] = ['none', 'subtle', 'strong', 'accent'];
const FIT_MODES: StageFit[] = ['cover', 'contain'];

function buildInitialScenes(store: FireflyStageStore): Record<string, SceneStageConfig> {
  const map: Record<string, SceneStageConfig> = {};
  const fallbackWidth = store.unifiedWidth || DEFAULT_SCENE_STAGE.width;
  for (const scene of FIREFLY_SCENES) {
    const saved = store.scenes?.[scene.id] ?? {};
    map[scene.id] = {
      ...DEFAULT_SCENE_STAGE,
      width: fallbackWidth,
      ...saved,
    };
  }
  return map;
}

export function FireflyCaseStudy({ onClose }: { onClose?: () => void }) {
  const { speed, lang } = useDesignSystem();
  const initialStore = savedStageConfig as FireflyStageStore;

  const [activeCategory, setActiveCategory] = useState<FireflyCategoryId>('car-control');
  const [activeSceneId, setActiveSceneId] = useState<string>(FIREFLY_SCENES[0].id);
  const [replaySeed, setReplaySeed] = useState(0);
  const [autoCycle, setAutoCycle] = useState(false);
  const [tuneOpen, setTuneOpen] = useState(false);
  const [scenesConfig, setScenesConfig] = useState<Record<string, SceneStageConfig>>(() =>
    buildInitialScenes(initialStore)
  );
  const [detectedDims, setDetectedDims] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [copiedStage, setCopiedStage] = useState(false);
  const [appliedCategoryMsg, setAppliedCategoryMsg] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const categoryScenes = useMemo(
    () => FIREFLY_SCENES.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const activeScene = useMemo(
    () =>
      categoryScenes.find((s) => s.id === activeSceneId) ??
      categoryScenes[0] ??
      FIREFLY_SCENES[0],
    [categoryScenes, activeSceneId]
  );

  const activeCategoryMeta = useMemo(
    () => FIREFLY_CATEGORIES.find((c) => c.id === activeCategory) ?? FIREFLY_CATEGORIES[0],
    [activeCategory]
  );

  const stage = scenesConfig[activeScene.id] ?? DEFAULT_SCENE_STAGE;
  const displayTitle = stage.customTitle?.trim() ? stage.customTitle : activeScene.title;
  const displayNote = stage.customNote?.trim() ? stage.customNote : activeScene.motionNote;

  const updateCurrentStage = (patch: Partial<SceneStageConfig>) => {
    setScenesConfig((prev) => ({
      ...prev,
      [activeScene.id]: { ...(prev[activeScene.id] ?? DEFAULT_SCENE_STAGE), ...patch },
    }));
  };

  const applyStageToCategory = () => {
    const { customTitle: _t, customNote: _n, ...framingOnly } = stage;
    setScenesConfig((prev) => {
      const next = { ...prev };
      for (const s of categoryScenes) {
        const existing = next[s.id] ?? DEFAULT_SCENE_STAGE;
        next[s.id] = {
          ...existing,
          ...framingOnly,
        };
      }
      return next;
    });
    setAppliedCategoryMsg(true);
    window.setTimeout(() => setAppliedCategoryMsg(false), 1600);
  };

  const handleSelectCategory = (cat: FireflyCategoryId) => {
    setActiveCategory(cat);
    const first = FIREFLY_SCENES.find((s) => s.category === cat);
    if (first) setActiveSceneId(first.id);
  };

  const stepScene = (delta: number) => {
    const idx = categoryScenes.findIndex((s) => s.id === activeScene.id);
    if (idx === -1) return;
    const next = categoryScenes[(idx + delta + categoryScenes.length) % categoryScenes.length];
    setActiveSceneId(next.id);
  };

  const buildPayload = (): FireflyStageStore => ({
    unifiedWidth: initialStore.unifiedWidth || DEFAULT_SCENE_STAGE.width,
    scenes: scenesConfig,
  });

  const handleSaveToCode = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch('/__studio/save-firefly-stage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setSaveMessage(data.ok ? 'Saved all 25 scene configs to code' : data.message);
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyAllFramings = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(buildPayload(), null, 2));
      setCopiedStage(true);
      window.setTimeout(() => setCopiedStage(false), 1600);
    } catch {
      setCopiedStage(false);
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed, activeScene.id, replaySeed]);

  useEffect(() => {
    if (!autoCycle) return;
    const id = window.setInterval(() => {
      setActiveSceneId((prevId) => {
        const idx = categoryScenes.findIndex((s) => s.id === prevId);
        const next = categoryScenes[(idx + 1) % categoryScenes.length];
        return next ? next.id : prevId;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [autoCycle, categoryScenes]);

  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <CaseShell
      id="firefly"
      theme="lime"
      logoSrc={FIREFLY_CASE_META.logoSrc}
      title={FIREFLY_CASE_META.title}
      summary={FIREFLY_CASE_META.summary}
      badges={[`Flagship Case · ${FIREFLY_CASE_META.year}`, `${FIREFLY_SCENES.length} Motion Assets`]}
      onClose={onClose}
    >
      <div className="firefly-narrative">
        <div className="firefly-narrative-col">
          <span className="firefly-narrative-label">
            {lang === 'zh' ? '项目背景与问题' : 'Context & Problem'}
          </span>
          <p>
            {lang === 'zh'
              ? '面向蔚来全新品牌 firefly 萤火虫移动端体验，需要将购车预订、提车仪式、高频车控与蓝牙状态串联成一致、温暖且高可信度的交互反馈。'
              : 'For NIO’s new firefly mobile experience, order milestones, delivery rituals, and daily remote car controls needed cohesive feedback that makes vehicle state immediately legible and emotionally alive.'}
          </p>
        </div>
        <div className="firefly-narrative-col">
          <span className="firefly-narrative-label">
            {lang === 'zh' ? '我的职责' : 'My Role'}
          </span>
          <p>
            {lang === 'zh'
              ? '资深动态设计师（2024/11 – 2026/09）：主导 Lumo 情感化微交互、车控循环状态 Lottie 资产，并参与 Blender → Unity 流程下的 3D 车型车漆材质与 HDR 表现还原。'
              : 'Senior Motion Designer (Nov 2024 – Sep 2026): led Lumo emotional interaction choreography, car-control Lottie loops, and Blender-to-Unity 3D vehicle color, material, and HDR look-development.'}
          </p>
        </div>
        <div className="firefly-narrative-col">
          <span className="firefly-narrative-label">
            {lang === 'zh' ? '设计思考' : 'Design Thinking'}
          </span>
          <p>
            {lang === 'zh'
              ? '克制而不失性格：车控反馈优先服务状态辨识与响应速度，仪式感节点通过弹性曲线与图形节奏放大情感记忆点。'
              : 'Motion clarifies state first: remote control loops prioritize instant confirmation and low cognitive friction, while milestone moments carry expressive Lumo timing.'}
          </p>
        </div>
      </div>

      <div className="firefly-stage">
        {/* LEFT: Unified-Width, Per-Scene Height & Chrome DeviceStage */}
        <div className="firefly-device-col">
          <DeviceStage
            width={stage.width}
            height={stage.height}
            radius={stage.radius}
            borderStyle={stage.borderStyle}
            borderWidth={stage.borderWidth}
            showStatusBar={stage.showStatusBar}
            showHomeBar={stage.showHomeBar}
            label={`Firefly scene preview: ${displayTitle}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeScene.id}-${replaySeed}`}
                className="firefly-media-layer"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
              >
                {activeScene.mediaType === 'mp4' ? (
                  <video
                    ref={videoRef}
                    src={activeScene.mediaSrc}
                    className="firefly-media"
                    onLoadedMetadata={(e) => {
                      const v = e.currentTarget;
                      if (v.videoWidth && v.videoHeight) {
                        setDetectedDims(`${v.videoWidth} × ${v.videoHeight}`);
                      }
                    }}
                    style={{
                      objectFit: stage.fit,
                      transform: `scale(${stage.scale}) translate(${stage.offsetX}px, ${stage.offsetY}px)`,
                    }}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={`${activeScene.mediaSrc}?r=${replaySeed}`}
                    alt={displayTitle}
                    className="firefly-media"
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      if (img.naturalWidth && img.naturalHeight) {
                        setDetectedDims(`${img.naturalWidth} × ${img.naturalHeight}`);
                      }
                    }}
                    style={{
                      objectFit: stage.fit,
                      transform: `scale(${stage.scale}) translate(${stage.offsetX}px, ${stage.offsetY}px)`,
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </DeviceStage>

          <div className="firefly-caption-bar">
            <span className="firefly-caption-title">{displayTitle}</span>
            <span className="ds-muted">
              {stage.width} × {stage.height}px stage
              {detectedDims ? ` · source ${detectedDims}` : ''}
            </span>
          </div>

          <div className="firefly-device-actions">
            <Button variant="subtle" onClick={() => stepScene(-1)}>
              &larr; Prev
            </Button>
            <Button variant="subtle" onClick={() => setReplaySeed((n) => n + 1)}>
              Replay
            </Button>
            <Button
              variant={autoCycle ? 'primary' : 'ghost'}
              onClick={() => setAutoCycle((v) => !v)}
            >
              {autoCycle ? 'Auto: ON' : 'Auto: OFF'}
            </Button>
            <Button variant="subtle" onClick={() => stepScene(1)}>
              Next &rarr;
            </Button>
          </div>
        </div>

        {/* RIGHT: Scene Controller & Full Custom Stage Editor */}
        <div className="firefly-controls-col">
          <Card>
            <div className="firefly-control-section">
              <div className="firefly-section-head">
                <span className="firefly-kicker">01 · 选择体验板块</span>
                <Button
                  variant={tuneOpen ? 'primary' : 'subtle'}
                  onClick={() => setTuneOpen((v) => !v)}
                >
                  {tuneOpen ? 'Close Stage Editor' : 'Edit Stage & Crop'}
                </Button>
              </div>
              <div className="firefly-pill-row">
                {FIREFLY_CATEGORIES.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={activeCategory === cat.id ? 'primary' : 'subtle'}
                    onClick={() => handleSelectCategory(cat.id)}
                  >
                    {cat.label}
                  </Button>
                ))}
              </div>
              <p className="ds-muted firefly-cat-desc">{activeCategoryMeta.description}</p>
            </div>

            {tuneOpen && (
              <div className="firefly-control-section firefly-stage-editor">
                <div className="firefly-section-head">
                  <span className="firefly-kicker">
                    自定义展台 · 当前「{displayTitle}」
                  </span>
                  <div className="firefly-pill-row">
                    {import.meta.env.DEV && (
                      <Button variant="primary" onClick={handleSaveToCode} disabled={saving}>
                        {saving ? 'Saving...' : 'Save to Code'}
                      </Button>
                    )}
                    <Button variant="subtle" onClick={applyStageToCategory}>
                      {appliedCategoryMsg ? 'Applied!' : 'Apply to Category'}
                    </Button>
                    <Button variant="ghost" onClick={() => updateCurrentStage(DEFAULT_SCENE_STAGE)}>
                      Reset
                    </Button>
                    <Button variant="ghost" onClick={handleCopyAllFramings}>
                      {copiedStage ? 'Copied' : 'Copy JSON'}
                    </Button>
                  </div>
                </div>

                {saveMessage && <div className="firefly-save-banner">{saveMessage}</div>}

                {/* Geometry & Crop Sliders */}
                <div className="firefly-slider-grid">
                  <label className="firefly-slider-field">
                    <span>单场景宽度 · Stage Width ({stage.width}px)</span>
                    <input
                      type="range"
                      min={200}
                      max={560}
                      step={4}
                      value={stage.width}
                      onChange={(e) => updateCurrentStage({ width: Number(e.target.value) })}
                    />
                  </label>

                  <label className="firefly-slider-field">
                    <span>单场景高度 · Phone Length ({stage.height}px)</span>
                    <input
                      type="range"
                      min={260}
                      max={780}
                      step={4}
                      value={stage.height}
                      onChange={(e) => updateCurrentStage({ height: Number(e.target.value) })}
                    />
                  </label>

                  <label className="firefly-slider-field">
                    <span>缩放裁剪 · Zoom ({stage.scale.toFixed(2)}x)</span>
                    <input
                      type="range"
                      min={1}
                      max={1.4}
                      step={0.01}
                      value={stage.scale}
                      onChange={(e) => updateCurrentStage({ scale: Number(e.target.value) })}
                    />
                  </label>

                  <label className="firefly-slider-field">
                    <span>圆角 · Corner Radius ({stage.radius}px)</span>
                    <input
                      type="range"
                      min={0}
                      max={56}
                      step={2}
                      value={stage.radius}
                      onChange={(e) => updateCurrentStage({ radius: Number(e.target.value) })}
                    />
                  </label>

                  <label className="firefly-slider-field">
                    <span>水平偏移 · Offset X ({stage.offsetX}px)</span>
                    <input
                      type="range"
                      min={-60}
                      max={60}
                      step={1}
                      value={stage.offsetX}
                      onChange={(e) => updateCurrentStage({ offsetX: Number(e.target.value) })}
                    />
                  </label>

                  <label className="firefly-slider-field">
                    <span>垂直偏移 · Offset Y ({stage.offsetY}px)</span>
                    <input
                      type="range"
                      min={-80}
                      max={80}
                      step={1}
                      value={stage.offsetY}
                      onChange={(e) => updateCurrentStage({ offsetY: Number(e.target.value) })}
                    />
                  </label>

                  <label className="firefly-slider-field">
                    <span>边框粗细 · Border Width ({stage.borderWidth}px)</span>
                    <input
                      type="range"
                      min={0}
                      max={12}
                      step={1}
                      value={stage.borderWidth}
                      onChange={(e) => updateCurrentStage({ borderWidth: Number(e.target.value) })}
                    />
                  </label>
                </div>

                {/* Chrome & Border Toggles */}
                <div className="firefly-toggle-row">
                  <div className="firefly-pill-row">
                    <span className="ds-muted">边框:</span>
                    {BORDER_STYLES.map((b) => (
                      <Button
                        key={b}
                        variant={stage.borderStyle === b ? 'primary' : 'ghost'}
                        onClick={() => updateCurrentStage({ borderStyle: b })}
                      >
                        {b}
                      </Button>
                    ))}
                  </div>

                  <div className="firefly-pill-row">
                    <span className="ds-muted">填充:</span>
                    {FIT_MODES.map((fit) => (
                      <Button
                        key={fit}
                        variant={stage.fit === fit ? 'primary' : 'ghost'}
                        onClick={() => updateCurrentStage({ fit })}
                      >
                        {fit}
                      </Button>
                    ))}
                  </div>

                  <div className="firefly-pill-row">
                    <Button
                      variant={stage.showStatusBar ? 'primary' : 'ghost'}
                      onClick={() => updateCurrentStage({ showStatusBar: !stage.showStatusBar })}
                    >
                      顶部状态栏: {stage.showStatusBar ? 'ON' : 'OFF'}
                    </Button>
                    <Button
                      variant={stage.showHomeBar ? 'primary' : 'ghost'}
                      onClick={() => updateCurrentStage({ showHomeBar: !stage.showHomeBar })}
                    >
                      底部 Bar: {stage.showHomeBar ? 'ON' : 'OFF'}
                    </Button>
                  </div>
                </div>

                {/* Custom Title & Note per Scene */}
                <div className="firefly-text-edit-grid">
                  <label className="firefly-slider-field">
                    <span>画面标题 (可自定义)</span>
                    <input
                      type="text"
                      className="firefly-text-input"
                      value={stage.customTitle ?? activeScene.title}
                      onChange={(e) => updateCurrentStage({ customTitle: e.target.value })}
                    />
                  </label>
                  <label className="firefly-slider-field">
                    <span>动效说明 (可自定义)</span>
                    <input
                      type="text"
                      className="firefly-text-input"
                      value={stage.customNote ?? activeScene.motionNote}
                      onChange={(e) => updateCurrentStage({ customNote: e.target.value })}
                    />
                  </label>
                </div>
              </div>
            )}

            <div className="firefly-control-section">
              <span className="firefly-kicker">
                02 · 切换交互场景 ({categoryScenes.length} scenes)
              </span>
              <div className="firefly-scene-grid">
                {categoryScenes.map((scene, idx) => {
                  const isSelected = scene.id === activeScene.id;
                  const customLabel = scenesConfig[scene.id]?.customTitle?.trim() || scene.title;
                  return (
                    <Button
                      key={scene.id}
                      variant={isSelected ? 'primary' : 'subtle'}
                      onClick={() => setActiveSceneId(scene.id)}
                    >
                      {String(idx + 1).padStart(2, '0')} · {customLabel}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="firefly-control-section">
              <span className="firefly-kicker">03 · 动效设计说明</span>
              <div className="firefly-note-box">
                <div className="firefly-note-head">
                  <strong>{displayTitle}</strong>
                  <Badge>{activeScene.tag}</Badge>
                </div>
                <p className="ds-muted">{displayNote}</p>
              </div>
            </div>

            <div className="firefly-meta-footer">
              <span>
                Stage: <code>{stage.width} &times; {stage.height}px</code>
              </span>
              <span>
                Scope: <code>data-theme=&quot;firefly&quot;</code>
              </span>
            </div>
          </Card>
        </div>
      </div>
    </CaseShell>
  );
}
