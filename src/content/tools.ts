import type { AppLang } from '../design-system/motion/MotionContext';

export interface ToolProductSpec {
  id: string;
  name: string;
  tagline: string;
  status: string;
  kind: 'macOS App' | 'AE Plugin' | 'AE Script';
  problem: string;
  features: string[];
  stack: string;
  useCase: string;
  githubHref: string;
  docHref?: string;
  iconSrc?: string;
  posterSrc?: string;
  videoSrc?: string;
  hasCaseStudy?: boolean;
}

export interface FormattoCaseCopy {
  badge: string;
  statusBadge: string;
  title: string;
  subtitle: string;
  backLabel: string;
  githubLabel: string;
  docsLabel: string;
  sections: {
    whyTitle: string;
    whyBody: string[];
    problemTitle: string;
    problemBullets: string[];
    featuresTitle: string;
    features: { name: string; detail: string }[];
    designTitle: string;
    designBullets: string[];
    aiWorkflowTitle: string;
    aiWorkflowBody: string[];
    tradeoffsTitle: string;
    tradeoffsBullets: string[];
  };
}

export const FORMATTO_CASE_BY_LANG: Record<AppLang, FormattoCaseCopy> = {
  en: {
    badge: 'Independent Software · Case Study',
    statusBadge: 'In Development · Experimental',
    title: 'Formatto — A Small Utility for Working with Media',
    subtitle:
      'A focused native macOS tool built for motion designers and product creators who constantly convert, inspect, crop, and review animated assets.',
    backLabel: '← Back to Work',
    githubLabel: 'View on GitHub',
    docsLabel: 'Product Notes',
    sections: {
      whyTitle: '01 · Why I Built Formatto',
      whyBody: [
        'In everyday motion and product work, exporting an animation is only half the job. Checking alpha edges on an APNG, comparing WebP vs. GIF compression, trimming a 16:9 clip for a UI stage, or stepping frame-by-frame to catch a 1-frame pop usually meant bouncing between four separate tools and terminal commands.',
        'Formatto started as an experiment in personal software: instead of waiting for an ideal utility, could I design and build a quiet, native macOS workspace tailored directly to my own creative workflow?',
      ],
      problemTitle: '02 · Workflow Friction It Solves',
      problemBullets: [
        'Fragmented toolchain: ffmpeg CLI commands for conversion, QuickTime for rough playback, Photoshop or web apps for GIF/APNG checks.',
        'No fast frame-by-frame inspection: standard desktop previews make it awkward to scrub single frames, zoom into anti-aliasing artifacts, and verify loop seams.',
        'Loss of context while cropping & compressing: designers need immediate visual feedback rather than blind export presets.',
      ],
      featuresTitle: '03 · Core Capabilities',
      features: [
        {
          name: 'Multi-format Conversion',
          detail: 'Streamlined export across APNG, WebP, GIF, and MP4 tailored for product UI handoff and web publishing.',
        },
        {
          name: 'Interactive Media Preview',
          detail: 'Real-time canvas preview with smooth Zoom & Pan so subtle motion curves and edge artifacts stay inspectable.',
        },
        {
          name: 'Non-destructive Crop',
          detail: 'Visual framing and aspect-ratio crop directly on the preview stage before transcoding.',
        },
        {
          name: 'Frame-by-Frame Review',
          detail: 'Precise single-frame stepping to verify timing, keyframes, and seamless loop boundaries.',
        },
      ],
      designTitle: '04 · Product & Interaction Decisions',
      designBullets: [
        'Canvas-first hierarchy: keep the media viewport as the focal point while collapsing format parameters into a clean, scannable inspector.',
        'Native desktop feel: prioritize keyboard-driven scrubbing, predictable macOS window ergonomics, and low visual noise.',
        'Restrained scope: deliberately avoid turning Formatto into a timeline editor — stay fast at the "last mile" of media review and conversion.',
      ],
      aiWorkflowTitle: '05 · From Design Concept to Working Software with AI Coding',
      aiWorkflowBody: [
        'I am a designer with a software engineering degree rather than a full-time macOS engineer. Building Formatto leaned heavily on AI-assisted coding workflows with Cursor and Codex — using them to bridge SwiftUI architecture, media pipeline bindings, and edge-case debugging while I drove interaction specs, visual hierarchy, and real-world testing.',
        'Working this way compressed the gap between "having a workflow idea" and "running a real native app on my Mac" from months into iterative weekend sprints.',
      ],
      tradeoffsTitle: '06 · Current Status, Limitations & Trade-offs',
      tradeoffsBullets: [
        'Status: In Development / Experimental — actively used in my own workflow and iterated in public on GitHub, not yet packaged as a commercial release.',
        'Codec edge cases: certain high-bit-depth or variable-frame-rate sources still require careful normalization in the underlying transcoding pipeline.',
        'Intentional trade-off: optimizing for single-asset craft inspection and fast conversion rather than batch enterprise encoding.',
      ],
    },
  },
  zh: {
    badge: '独立软件 · 案例拆解',
    statusBadge: '开发中 · 实验项目',
    title: 'Formatto — 面向创作者的轻量媒体工作台',
    subtitle:
      '一款原生 macOS 媒体格式转换与审片小工具，服务于高频处理 APNG / WebP / GIF / MP4 的动态与产品设计师。',
    backLabel: '← 返回作品',
    githubLabel: '查看 GitHub',
    docsLabel: '产品文档',
    sections: {
      whyTitle: '01 · 为什么要做 Formatto',
      whyBody: [
        '在日常动态与产品交付里，导出成片往往只是开始：检查 APNG 边缘透明通道、对比 WebP 与 GIF 体积、按界面比例裁切预览视频、或者逐帧拉片排查 1 帧跳变，过去常常要在终端命令和三四个零散软件之间来回切换。',
        'Formatto 源于一次「个人软件」实验——与其等待别人做出顺手的工具，不如自己把设计想法直接做成真正跑在 macOS 上的轻量工作台。',
      ],
      problemTitle: '02 · 解决的真实痛点',
      problemBullets: [
        '工具链割裂：转码靠命令行、预览靠系统播放器、检查动图循环与压缩又要切到网页工具或 Photoshop。',
        '缺少顺手的逐帧审片：常规播放器很难在放大画面的同时逐帧步进、核对循环接缝与抗锯齿细节。',
        '裁切与压缩缺少直观上下文：设计师需要在画布上所见即所得地构图，而不是盲填导出参数。',
      ],
      featuresTitle: '03 · 核心功能',
      features: [
        {
          name: '多格式转换',
          detail: '围绕产品交付与网页展示高频格式（APNG / WebP / GIF / MP4）提供简洁高效的转换流。',
        },
        {
          name: '交互式画布预览',
          detail: '支持流畅的缩放（Zoom）与平移（Pan），方便近距离检查动效细节与像素边缘。',
        },
        {
          name: '可视化裁切（Crop）',
          detail: '在预览画布上直接框选比例与裁切区域，减少重复进剪辑软件的往返。',
        },
        {
          name: '逐帧拉片（Frame-by-Frame）',
          detail: '精确到单帧的前后步进，快速核对节奏关键帧与循环头尾衔接。',
        },
      ],
      designTitle: '04 · 交互与设计决策',
      designBullets: [
        '画布优先的信息层级：让媒体画面占据绝对主体，参数区保持克制、易扫读，不喧宾夺主。',
        '原生桌面手感：围绕键盘步进、清晰的窗口秩序与低噪音视觉来构建日常高频使用体验。',
        '刻意收窄边界：不做大而全的剪辑时间轴，只把「交付最后一公里」的审片与转码做到顺手。',
      ],
      aiWorkflowTitle: '05 · 借助 AI 编程工具从设计稿走向可运行软件',
      aiWorkflowBody: [
        '我拥有软件工程本科背景，但并非专职 macOS 工程师。在开发 Formatto 的过程中，我大量结合 Cursor / Codex 等 AI 编程工具来协作完成 SwiftUI 结构、底层媒体管线衔接与边界调试，而我则专注于产品定义、交互细节、界面秩序与真实场景验证。',
        '这种协作方式让「脑海里的工作流想法」与「桌面上可运行的原生应用」之间的距离被大幅缩短。',
      ],
      tradeoffsTitle: '06 · 当前状态、限制与取舍',
      tradeoffsBullets: [
        '当前状态：In Development / Experimental（开发中·实验阶段）——目前主要服务于个人工作流并在 GitHub 持续迭代，尚未作为正式商业产品发布。',
        '编码边界：部分高色深或可变帧率素材在底层转码链路中仍需做更细致的兼容处理。',
        '主动取舍：优先服务单素材的精细审片与轻量转换，暂不追求重型批量转码队列。',
      ],
    },
  },
};

export const TOOL_PRODUCTS_BY_LANG: Record<AppLang, ToolProductSpec[]> = {
  en: [
    {
      id: 'formatto',
      name: 'Formatto',
      tagline: 'A small macOS utility for media conversion, cropping, and frame-by-frame review.',
      status: 'In Development · Experimental',
      kind: 'macOS App',
      problem: 'Bridges the gap between raw motion exports and product-ready APNG, WebP, GIF, and MP4 assets without bouncing across CLI scripts and multiple viewers.',
      features: ['APNG / WebP / GIF / MP4 conversion', 'Zoom & pan media canvas', 'Visual crop', 'Frame-by-frame stepping'],
      stack: 'Swift / SwiftUI · macOS Native · AI-assisted workflow (Cursor / Codex)',
      useCase: 'Daily motion QA, UI asset handoff, and portfolio video optimization.',
      githubHref: 'https://github.com/ryanwzy-code/Formatto',
      docHref: 'https://app.notion.com/p/445410167c6581ca9fa3c3595e25d913',
      iconSrc: '/assets/previews/formatto-icon.png',
      posterSrc: '/assets/previews/formatto.jpg',
      videoSrc: '/assets/previews/formatto.mp4',
      hasCaseStudy: true,
    },
    {
      id: 'chamferrig',
      name: 'ChamferRig',
      tagline: 'Parametric chamfer & vertex-rounding rigging script for After Effects.',
      status: 'Open Source · v1.1',
      kind: 'AE Script',
      problem: 'After Effects has native rounded rectangles, but no non-destructive way to bevel arbitrary shape vertices with independent per-vertex circular filleting.',
      features: ['Global & per-vertex chamfer/roundness sliders', 'Supports Rect, Ellipse, Polygon & Star paths', 'Scattered vertex rigging', 'One-click Bake / Delete Rig'],
      stack: 'ExtendScript · Pseudo-Effect FFX · Procedural Bezier Expressions',
      useCase: 'Tech UI motion graphics, HUD frames, and industrial brand systems (its math also powers this site’s Chamfer theme).',
      githubHref: 'https://github.com/ryanwzy-code/ChamferRig',
      docHref: 'https://app.notion.com/p/439410167c6581e88594d78f4f6e206c',
      posterSrc: '/assets/previews/chamferrig.jpg',
      videoSrc: '/assets/previews/chamferrig.mp4',
    },
    {
      id: 'chamfergrid',
      name: 'ChamferGrid',
      tagline: 'Modular chamfered grid templates and effectors for After Effects.',
      status: 'Open Source',
      kind: 'AE Script',
      problem: 'Setting up synchronized multi-cell chamfered layout grids by hand in After Effects is repetitive and fragile whenever timing or proportions change.',
      features: ['Procedural chamfered grid generator', 'Modular effectors for synchronized animation', 'Parametric spacing & cut geometry'],
      stack: 'ExtendScript · After Effects Expression Rigging',
      useCase: 'Brand reveal grids, bento-style UI showcases, and modular campaign toolkits.',
      githubHref: 'https://github.com/ryanwzy-code/ChamferGrid',
      docHref: 'https://app.notion.com/p/439410167c658144bcd0e6b4405742b7',
      posterSrc: '/assets/previews/chamfergrid.jpg',
      videoSrc: '/assets/previews/chamfergrid.mp4',
    },
    {
      id: 'glassfx',
      name: 'GlassFX',
      tagline: 'Native optical glass refraction plugin for After Effects.',
      status: 'Experimental · Native SDK',
      kind: 'AE Plugin',
      problem: 'Achieving clean, controllable optical refraction and dispersion directly on Shape, Text, and Mask layers in AE normally requires slow displacement hacks or 3D round-trips.',
      features: ['Real-time optical refraction shader', 'Works across Shape, Text, Mask & Solid layers', 'Controllable bevel edge & chromatic feel'],
      stack: 'C++ · After Effects SDK',
      useCase: 'Editorial title cards, tactile UI lens transitions, and brand motion experiments.',
      githubHref: 'https://github.com/ryanwzy-code/GlassFX',
      docHref: 'https://app.notion.com/p/43d410167c658193b038cc532353d69f',
      posterSrc: '/assets/previews/glassfx.jpg',
      videoSrc: '/assets/previews/glassfx.mp4',
    },
    {
      id: 'gridwarp',
      name: 'GridWarp',
      tagline: 'Native geometry deformation & grid-warping plugin for After Effects.',
      status: 'Experimental · Native SDK',
      kind: 'AE Plugin',
      problem: 'Built to explore smoother, parametric grid-based spatial warping directly inside the AE effect pipeline.',
      features: ['Parametric grid distortion', 'Native AE effect performance', 'Keyframeable deformation controls'],
      stack: 'C++ · After Effects SDK',
      useCase: 'Kinetic typography distortion, spatial transitions, and experimental motion graphics.',
      githubHref: 'https://github.com/ryanwzy-code/GridWarp',
      docHref: 'https://app.notion.com/p/439410167c6581a4b26bd05f87d134da',
      posterSrc: '/assets/previews/gridwarp.jpg',
      videoSrc: '/assets/previews/gridwarp.mp4',
    },
    {
      id: 'cosmic',
      name: 'Cosmic',
      tagline: 'Native visual effect experiment built with the After Effects SDK.',
      status: 'Experimental · Native SDK',
      kind: 'AE Plugin',
      problem: 'An R&D plugin exploring custom pixel-level visual effects and procedural look generation natively in C++.',
      features: ['Custom C++ pixel pipeline', 'Procedural visual texture & light response', 'Direct AE timeline keyframing'],
      stack: 'C++ · After Effects SDK',
      useCase: 'Visual R&D, atmospheric backgrounds, and creative effect exploration.',
      githubHref: 'https://github.com/ryanwzy-code/Cosmic',
      docHref: 'https://app.notion.com/p/439410167c6581158e99c9778dbe6aaa',
      posterSrc: '/assets/previews/cosmic.jpg',
      videoSrc: '/assets/previews/cosmic.mp4',
    },
  ],
  zh: [
    {
      id: 'formatto',
      name: 'Formatto',
      tagline: '面向动态与产品创作者的原生 macOS 媒体转换与逐帧审片工具。',
      status: '开发中 · 实验项目',
      kind: 'macOS App',
      problem: '解决动效导出后在命令行、播放器与多款转换工具间频繁切换的割裂体验。',
      features: ['APNG / WebP / GIF / MP4 转换', '画布缩放与平移预览', '可视化裁切', '逐帧拉片检查'],
      stack: 'Swift / SwiftUI · macOS 原生 · AI 辅助编程（Cursor / Codex）',
      useCase: '日常动效质检、产品 UI 资产交付与作品集视频压缩。',
      githubHref: 'https://github.com/ryanwzy-code/Formatto',
      docHref: 'https://app.notion.com/p/445410167c6581ca9fa3c3595e25d913',
      iconSrc: '/assets/previews/formatto-icon.png',
      posterSrc: '/assets/previews/formatto.jpg',
      videoSrc: '/assets/previews/formatto.mp4',
      hasCaseStudy: true,
    },
    {
      id: 'chamferrig',
      name: 'ChamferRig',
      tagline: 'After Effects 参数化倒角与顶点圆弧绑定脚本。',
      status: '开源 · v1.1',
      kind: 'AE Script',
      problem: 'AE 原生仅支持矩形圆角，缺少对任意矢量路径顶点进行非破坏性倒角及 8 顶点独立圆弧倒圆的工具。',
      features: ['全局与逐点 Chamfer / Round Corners 控制', '支持矩形、椭圆、多边形与星形转路径', '离散选点一键绑定', '一键烘焙与清除 Rig'],
      stack: 'ExtendScript · Pseudo-Effect FFX · 贝塞尔圆弧表达式',
      useCase: '科技感 UI 动效、HUD 边框与工业风格品牌视觉（本网站的 Chamfer 主题即复用其同款算法）。',
      githubHref: 'https://github.com/ryanwzy-code/ChamferRig',
      docHref: 'https://app.notion.com/p/439410167c6581e88594d78f4f6e206c',
      posterSrc: '/assets/previews/chamferrig.jpg',
      videoSrc: '/assets/previews/chamferrig.mp4',
    },
    {
      id: 'chamfergrid',
      name: 'ChamferGrid',
      tagline: 'After Effects 模块化倒角网格系统与联动效果器。',
      status: '开源',
      kind: 'AE Script',
      problem: '手动在 AE 中维护多单元倒角网格既耗时又脆弱，一旦调整比例或节奏就需要大面积重做。',
      features: ['程序化倒角网格生成', '模块化联动动画效果器', '间距与切角参数实时可控'],
      stack: 'ExtendScript · After Effects 表达式系统',
      useCase: '品牌发布网格演绎、Bento 风格产品展示与可复用活动模板。',
      githubHref: 'https://github.com/ryanwzy-code/ChamferGrid',
      docHref: 'https://app.notion.com/p/439410167c658144bcd0e6b4405742b7',
      posterSrc: '/assets/previews/chamfergrid.jpg',
      videoSrc: '/assets/previews/chamfergrid.mp4',
    },
    {
      id: 'glassfx',
      name: 'GlassFX',
      tagline: 'After Effects 原生光学玻璃折射插件。',
      status: '实验项目 · 原生 SDK',
      kind: 'AE Plugin',
      problem: '在 AE 中直接对形状、文字与遮罩层做出细腻可控的玻璃折射效果，传统置换方案既繁琐又难以实时调节。',
      features: ['原生光学折射管线', '兼容 Shape / Text / Mask / Solid 图层', '边缘倒角折射与质感参数可控'],
      stack: 'C++ · After Effects SDK',
      useCase: '标题卡片、触感透镜转场与品牌动效实验。',
      githubHref: 'https://github.com/ryanwzy-code/GlassFX',
      docHref: 'https://app.notion.com/p/43d410167c658193b038cc532353d69f',
      posterSrc: '/assets/previews/glassfx.jpg',
      videoSrc: '/assets/previews/glassfx.mp4',
    },
    {
      id: 'gridwarp',
      name: 'GridWarp',
      tagline: 'After Effects 原生几何网格变形插件。',
      status: '实验项目 · 原生 SDK',
      kind: 'AE Plugin',
      problem: '探索在 AE 原生效果管线中实现更流畅、参数化的网格空间变形能力。',
      features: ['参数化网格空间扭曲', '原生 C++ 实时性能', '完整支持时间轴关键帧'],
      stack: 'C++ · After Effects SDK',
      useCase: '动态字体变形、空间感转场与实验性视觉图形。',
      githubHref: 'https://github.com/ryanwzy-code/GridWarp',
      docHref: 'https://app.notion.com/p/439410167c6581a4b26bd05f87d134da',
      posterSrc: '/assets/previews/gridwarp.jpg',
      videoSrc: '/assets/previews/gridwarp.mp4',
    },
    {
      id: 'cosmic',
      name: 'Cosmic',
      tagline: '基于 After Effects SDK 构建的原生视觉特效实验插件。',
      status: '实验项目 · 原生 SDK',
      kind: 'AE Plugin',
      problem: '围绕原生像素级渲染与程序化视觉质感开展的 C++ 特效研发实验。',
      features: ['自定义 C++ 像素渲染管线', '程序化光效与质感响应', '支持 AE 时间轴关键帧控制'],
      stack: 'C++ · After Effects SDK',
      useCase: '视觉研发、氛围背景与创意特效探索。',
      githubHref: 'https://github.com/ryanwzy-code/Cosmic',
      docHref: 'https://app.notion.com/p/439410167c6581158e99c9778dbe6aaa',
      posterSrc: '/assets/previews/cosmic.jpg',
      videoSrc: '/assets/previews/cosmic.mp4',
    },
  ],
};
