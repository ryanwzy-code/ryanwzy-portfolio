import type { AppLang } from '../design-system/motion/MotionContext';
import type { ThemeId } from '../design-system/themes/registry';

export interface CaseAsset {
  src: string;
  type: 'video' | 'image';
  label: string;
  caption?: string;
}

export interface CaseChapter {
  id: string;
  title: string;
  description: string;
  assets: CaseAsset[];
}

export interface CaseComparison {
  title: string;
  leftLabel: string;
  rightLabel: string;
  left: CaseAsset;
  right: CaseAsset;
}

export interface CaseStudyData {
  id: string;
  theme: ThemeId;
  year: string;
  title: string;
  eyebrow: string;
  summary: string;
  credits?: string;
  tools?: string;
  externalLink?: { label: string; href: string };
  stats: Array<{ eyebrow: string; value: string; meta: string }>;
  heroReel?: { title: string; src: string; durationLabel: string };
  chapters?: CaseChapter[];
  comparisons?: CaseComparison[];
  gallery?: {
    title: string;
    description: string;
    columns: 2 | 3 | 4;
    aspect: '16/9' | '4/3' | '1/1';
    items: CaseAsset[];
  };
}

const JOLLYING_GIFS: CaseAsset[] = [
  { src: '/assets/jollying/gif_01_Frame.gif', type: 'image', label: '01 · Frame Structure' },
  { src: '/assets/jollying/gif_02_Essential.gif', type: 'image', label: '02 · Essential Edition' },
  { src: '/assets/jollying/gif_03_Couple.gif', type: 'image', label: '03 · Couple Set' },
  { src: '/assets/jollying/gif_04_Lock_info.gif', type: 'image', label: '04 · Lock Mechanism' },
  { src: '/assets/jollying/gif_05_51ca5b_054a3529224845b19b5e8c7f4b36bdf5_mv2.gif', type: 'image', label: '05 · Detail Loop A' },
  { src: '/assets/jollying/gif_06_51ca5b_05514bf1b9b44484ba272611ae343f63_mv2.gif', type: 'image', label: '06 · Detail Loop B' },
  { src: '/assets/jollying/gif_07_51ca5b_0fd3d99dc8514aacbbdbaa09eafa7e90_mv2.gif', type: 'image', label: '07 · Detail Loop C' },
  { src: '/assets/jollying/gif_08_51ca5b_1288654b6bf94d4baea1a6f38e361977_mv2.gif', type: 'image', label: '08 · Feature Showcase' },
  { src: '/assets/jollying/gif_09_51ca5b_311b17096a3747de8af4a592951d9153_mv2.gif', type: 'image', label: '09 · Taobao Loop 01' },
  { src: '/assets/jollying/gif_10_51ca5b_33ac0bf8beec4422a44795abcc764904_mv2.gif', type: 'image', label: '10 · Taobao Loop 02' },
  { src: '/assets/jollying/gif_11_51ca5b_3c40bbe8d9d340ce939344853ee3bd29_mv2.gif', type: 'image', label: '11 · Taobao Loop 03' },
  { src: '/assets/jollying/gif_12_51ca5b_3ee9d0662d3e443289dabcf76626273d_mv2.gif', type: 'image', label: '12 · Taobao Loop 04' },
];

const PLAYGROUND_RENDERS: CaseAsset[] = [
  { src: '/assets/playground-3d/img_01_51ca5b_0125be2ad36941d48277422fd7f023c3_mv2.jpg', type: 'image', label: 'Study 01' },
  { src: '/assets/playground-3d/img_02_51ca5b_079f33d45ed444849078651b350e8065_mv2.jpg', type: 'image', label: 'Study 02' },
  { src: '/assets/playground-3d/img_03_51ca5b_083ca79935ec4488823bb3f33faac329_mv2.png', type: 'image', label: 'Study 03' },
  { src: '/assets/playground-3d/img_04_51ca5b_13c9e4b0838648459a6a40365fc74933_mv2.jpg', type: 'image', label: 'Study 04' },
  { src: '/assets/playground-3d/img_05_51ca5b_16aa495e9d794a91878f036a64f3724c_mv2.jpg', type: 'image', label: 'Study 05' },
  { src: '/assets/playground-3d/img_06_51ca5b_190c766563b742b886159cc34de8c903_mv2.png', type: 'image', label: 'Study 06' },
  { src: '/assets/playground-3d/img_07_51ca5b_1dd4eadc7d214bc7a673c89e2c9e32f9_mv2.png', type: 'image', label: 'Study 07' },
  { src: '/assets/playground-3d/img_08_51ca5b_6de7b7e32cec41bfa441ec6a2c9a2497_mv2.png', type: 'image', label: 'Study 08' },
  { src: '/assets/playground-3d/img_09_51ca5b_7db73bc8d72c4afa95d2f2854a218fac_mv2.jpg', type: 'image', label: 'Study 09' },
  { src: '/assets/playground-3d/img_10_51ca5b_872ae69e11b04f35a42128e99a281d48_mv2.jpg', type: 'image', label: 'Study 10' },
  { src: '/assets/playground-3d/img_11_51ca5b_9ca76dfeda114cc3b281ec8120b7a000_mv2.jpg', type: 'image', label: 'Study 11' },
  { src: '/assets/playground-3d/img_12_51ca5b_a98d596c8b0f4d2785b4cf55a285fd95_mv2.jpg', type: 'image', label: 'Study 12' },
  { src: '/assets/playground-3d/img_13_51ca5b_f7793b7eed0e4f7a9cf1f6cd8574f1c5_mv2.jpg', type: 'image', label: 'Study 13' },
  { src: '/assets/playground-3d/img_14_51ca5b_f8940ef752dd416f9bf07dada4d4532c_mv2.jpg', type: 'image', label: 'Study 14' },
];

export const CASE_STUDY_IDS = [
  'firefly',
  'tiktok',
  'ant-fortune',
  'gtn9',
  'masoomake',
  'bestar',
  'flipos',
  'jollying',
  'ca22',
  'playground-3d',
  'repo-proposals',
] as const;

export const CASE_PREVIEWS: Record<string, { poster: string; video: string }> = Object.fromEntries(
  CASE_STUDY_IDS.map((id) => [
    id,
    {
      poster: `/assets/previews/${id}.jpg`,
      video: `/assets/previews/${id}.mp4`,
    },
  ])
);

export function getCaseStudy(id: string, lang: AppLang): CaseStudyData | null {
  const zh = lang === 'zh';

  const map: Record<string, CaseStudyData> = {
    tiktok: {
      id: 'tiktok',
      theme: 'tiktok',
      year: '2023–2024',
      eyebrow: zh ? '动态系统 · 海外运营' : 'Motion System · Operations',
      title: zh ? 'TikTok 海外运营动效体系' : 'TikTok Overseas Operations',
      summary: zh
        ? '2023 年加入 TikTok 担任资深动态设计师，主导品牌、推广、产品交互与内部视频模板四大板块，含 DevDay 2024 预告片与团队 2D 核心作品。'
        : 'Joined TikTok as a Senior Motion Designer in 2023 across four core pillars: Brand, Promotion, Product, and internal Template systems.',
      stats: [
        { eyebrow: zh ? '板块覆盖' : 'Pillars', value: '4', meta: 'Brand · Promo · Product · Template' },
        { eyebrow: zh ? '收录成片' : 'Motion Clips', value: '13', meta: 'MP4 Showreel & Deliverables' },
        { eyebrow: zh ? '职责范围' : 'Scope', value: '2D', meta: zh ? '主导核心动效与模板' : 'Lead 2D & Templates' },
        { eyebrow: zh ? '时间' : 'Timeline', value: '23–24', meta: 'TikTok Operations' },
      ],
      chapters: [
        {
          id: 'brand',
          title: zh ? 'Brand · 品牌与团队 Reel' : 'Brand & Team Reel',
          description: zh
            ? '多子品牌动态规范与团队年度合集，主导其中大部分 2D 动态项目。'
            : 'Motion principles and branding films across sub-brands, including the team showreel.',
          assets: [
            { src: '/assets/tiktok/vid_01_file.mp4', type: 'video', label: 'Team Showreel (2D Lead)' },
            { src: '/assets/tiktok/vid_02_file.mp4', type: 'video', label: 'TikTok DevDay 2024 Teaser' },
            { src: '/assets/tiktok/vid_03_file.mp4', type: 'video', label: 'Creator Rewards Rebrand Promo' },
          ],
        },
        {
          id: 'promotion',
          title: zh ? 'Promotion · 活动与功能推广' : 'Promotion & Campaigns',
          description: zh
            ? '面向全球用户的产品功能推广与教育类动态影片。'
            : 'Promotional and educational motion pieces for global feature rollouts.',
          assets: [
            { src: '/assets/tiktok/vid_04_file.mp4', type: 'video', label: '"Add Yours" Feature Promo' },
            { src: '/assets/tiktok/vid_05_file.mp4', type: 'video', label: 'Sign Up Promotion' },
            { src: '/assets/tiktok/vid_06_file.mp4', type: 'video', label: 'Campaign Teaser' },
          ],
        },
        {
          id: 'product',
          title: zh ? 'Product · 产品交互动效' : 'Product Interaction',
          description: zh
            ? '产品引导、首次评论彩蛋与内部技术团队 Trust & Safety 动效资产。'
            : 'Onboarding sequences, First Comment surprise animations, and Trust & Safety assets.',
          assets: [
            { src: '/assets/tiktok/vid_07_file.mp4', type: 'video', label: 'PicPic Onboarding' },
            { src: '/assets/tiktok/vid_08_file.mp4', type: 'video', label: 'First Comment Surprise' },
            { src: '/assets/tiktok/vid_09_file.mp4', type: 'video', label: 'Trust and Safety Assets' },
          ],
        },
        {
          id: 'template',
          title: zh ? 'Template · 内部视频模板系统' : 'Video Template System',
          description: zh
            ? '为内部运营与业务团队搭建的模块化易用视频模板组件。'
            : 'Modular video template components empowering internal teams to compose videos rapidly.',
          assets: [
            { src: '/assets/tiktok/vid_10_file.mp4', type: 'video', label: 'Tutorial Video Template 01' },
            { src: '/assets/tiktok/vid_11_file.mp4', type: 'video', label: 'Tutorial Video Template 02' },
            { src: '/assets/tiktok/vid_12_file.mp4', type: 'video', label: 'Sub-brand Kit A' },
            { src: '/assets/tiktok/vid_13_file.mp4', type: 'video', label: 'Sub-brand Kit B' },
          ],
        },
      ],
    },

    'ant-fortune': {
      id: 'ant-fortune',
      theme: 'kinetic',
      year: '2023',
      eyebrow: zh ? '产品引导动效' : 'Product · Onboarding',
      title: zh ? '蚂蚁财富' : 'Ant Fortune',
      summary: zh
        ? '金融理财产品新手引导流程的节奏编排与交互动效设计。'
        : 'Product onboarding choreography and core user-flow motion design for Ant Fortune.',
      credits: 'Visual: Wangzaizai · Motion: Ryan',
      tools: 'After Effects',
      stats: [
        { eyebrow: zh ? '类型' : 'Discipline', value: 'UI', meta: zh ? '新手引导动效' : 'Onboarding Motion' },
        { eyebrow: zh ? '成片' : 'Asset', value: '01', meta: 'MP4 Full Sequence' },
        { eyebrow: zh ? '角色' : 'Role', value: 'Motion', meta: 'Visual: Wangzaizai' },
        { eyebrow: zh ? '年份' : 'Year', value: '2023', meta: 'Fintech' },
      ],
      heroReel: {
        title: zh ? '蚂蚁财富 · 引导流程成片' : 'Ant Fortune · Onboarding Film',
        src: '/assets/ant-fortune/vid_01_file.mp4',
        durationLabel: '16:9 · Product Motion',
      },
    },

    gtn9: {
      id: 'gtn9',
      theme: 'paper',
      year: '2022',
      eyebrow: zh ? '品牌发布片 · 2D & 3D' : 'Brand Identity Film · 2D & 3D',
      title: zh ? 'GTN9 品牌升级' : 'GTN9 Rebrand',
      summary: zh
        ? '在 ReflexDesign 工作室为创意版权平台 GTN9 打造的 2023 新视觉动态原理与品牌发布影片。'
        : 'Created at ReflexDesign studio to unveil GTN9’s 2023 visual identity and core motion principles.',
      credits: 'Art Director: iso50 · Design: iso50 · Script & Motion: Ryan',
      tools: 'After Effects · Cinema 4D (Octane)',
      externalLink: { label: 'ReflexDesign Case', href: 'http://reflexdesign.cn/caseDetail.php?id=62&dhs=d02&hs=true' },
      stats: [
        { eyebrow: zh ? '维度' : 'Medium', value: '2D+3D', meta: 'AE + C4D Octane' },
        { eyebrow: zh ? '周期' : 'Timeline', value: '2 mos', meta: 'Aug–Sept 2022' },
        { eyebrow: zh ? '职责' : 'Role', value: 'Lead', meta: 'Script & Motion' },
        { eyebrow: zh ? '合作方' : 'Studio', value: 'Reflex', meta: 'ReflexDesign' },
      ],
      heroReel: {
        title: zh ? 'GTN9 · 2023 品牌发布影片' : 'GTN9 · 2023 Brand Launch Film',
        src: '/assets/gtn9/vid_01_file.mp4',
        durationLabel: '16:9 · Brand Launch',
      },
      gallery: {
        title: zh ? '关键视觉定帧' : 'Key Visual Still',
        description: zh ? '品牌图形动态化核心视觉规范定帧。' : 'Hero identity keyframe from the 2023 rebrand.',
        columns: 2,
        aspect: '16/9',
        items: [{ src: '/assets/gtn9/img_01_gtn9.jpg', type: 'image', label: 'GTN9 2023 Key Visual' }],
      },
    },

    masoomake: {
      id: 'masoomake',
      theme: 'paper',
      year: '2022',
      eyebrow: zh ? '品牌发布短片 · 2D & 3D' : 'Brand Launch Film · 2D & 3D',
      title: zh ? 'MASOOMAKE 品牌发布' : 'MASOOMAKE Launch',
      summary: zh
        ? '在 ReflexDesign 工作室为女鞋品牌 MASOOMAKE 打造的年轻化 2D 与 3D 融合品牌发布影片。'
        : 'Youthful 2D & 3D brand publishing animation created at ReflexDesign studio for MASOOMAKE.',
      credits: 'Design: JiangJiang, Kaka · Script: Yuki · Motion: Ryan',
      tools: 'After Effects · Cinema 4D (Octane)',
      externalLink: { label: 'ReflexDesign', href: 'http://reflexdesign.cn' },
      stats: [
        { eyebrow: zh ? '维度' : 'Medium', value: '2D+3D', meta: 'AE + C4D Octane' },
        { eyebrow: zh ? '周期' : 'Timeline', value: '2022', meta: 'July–Aug 2022' },
        { eyebrow: zh ? '职责' : 'Role', value: 'Motion', meta: 'Full Animation' },
        { eyebrow: zh ? '合作方' : 'Studio', value: 'Reflex', meta: 'ReflexDesign' },
      ],
      heroReel: {
        title: zh ? 'MASOOMAKE · 品牌发布短片' : 'MASOOMAKE · Brand Launch Film',
        src: '/assets/masoomake/vid_01_file.mp4',
        durationLabel: '16:9 · Launch Film',
      },
      gallery: {
        title: zh ? '品牌主视觉' : 'Brand Keyframe',
        description: zh ? '新视觉识别发布定帧。' : 'Launch visual identity still.',
        columns: 2,
        aspect: '16/9',
        items: [{ src: '/assets/masoomake/img_01_Masoo.jpg', type: 'image', label: 'MASOOMAKE Key Visual' }],
      },
    },

    bestar: {
      id: 'bestar',
      theme: 'paper',
      year: '2022–2023',
      eyebrow: zh ? '标志与逐帧动效' : 'Logo & Cel Motion',
      title: zh ? 'BeStar 咖啡' : 'BeStar',
      summary: zh
        ? '围绕 ReflexDesign 提供的两套品牌升级方案，分别完成质感手绘 vs 极简、长版 vs 短版的双方向标志动态演绎。'
        : 'Dual-direction dynamic logo interpretations created for two rebranding proposals at ReflexDesign.',
      credits: 'Art Director: kaka · Design: kaka, 77 · Script: Ryan, kaka · Motion: Ryan',
      tools: 'After Effects · Photoshop · Illustrator',
      stats: [
        { eyebrow: zh ? '方案方向' : 'Directions', value: '2', meta: 'Direction A & B' },
        { eyebrow: zh ? '成片版本' : 'Versions', value: '4', meta: 'Textured / Clean / Long / Short' },
        { eyebrow: zh ? '技法' : 'Craft', value: 'Cel', meta: '2D + Frame-by-frame' },
        { eyebrow: zh ? '周期' : 'Timeline', value: '22–23', meta: 'Dec 2022–Jan 2023' },
      ],
      comparisons: [
        {
          title: zh ? 'Direction A · 质感手绘版 vs 极简纯净版' : 'Direction A · Textured vs Clean',
          leftLabel: zh ? '质感版本 (Textured)' : 'Textured Version',
          rightLabel: zh ? '极简版本 (Clean)' : 'Clean Version',
          left: { src: '/assets/bestar/vid_01_file.mp4', type: 'video', label: 'Direction A · Textured' },
          right: { src: '/assets/bestar/vid_02_file.mp4', type: 'video', label: 'Direction A · Clean' },
        },
        {
          title: zh ? 'Direction B · 完整长版 vs 精简短版' : 'Direction B · Long vs Short',
          leftLabel: zh ? '长版本 (Long)' : 'Long Version',
          rightLabel: zh ? '短版本 (Short)' : 'Short Version',
          left: { src: '/assets/bestar/vid_03_file.mp4', type: 'video', label: 'Direction B · Long' },
          right: { src: '/assets/bestar/vid_04_file.mp4', type: 'video', label: 'Direction B · Short' },
        },
      ],
    },

    flipos: {
      id: 'flipos',
      theme: 'kinetic',
      year: '2022',
      eyebrow: zh ? '品牌动态规范' : 'Brand Identity System',
      title: 'Flipos',
      summary: zh
        ? '围绕标志性斜杠与“!”核心图形，在 ReflexDesign 打造的零售软件品牌动态资产体系。'
        : 'Motion identity assets built around the signature slash and exclamation mark for retail SaaS brand Flipos.',
      credits: 'Art Director & Design: KaKa · Motion: Ryan',
      tools: 'After Effects · Illustrator',
      externalLink: { label: 'ReflexDesign Case', href: 'http://reflexdesign.cn/caseDetail.php?id=73&classid=0&dhs=d02&hs=' },
      stats: [
        { eyebrow: zh ? '图形核心' : 'Motif', value: '/ !', meta: zh ? '斜杠与感叹号' : 'Slash & Exclamation' },
        { eyebrow: zh ? '动态资产' : 'Assets', value: '5', meta: '1 MP4 · 2 GIFs · 2 Stills' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D', meta: 'Identity Motion' },
        { eyebrow: zh ? '年份' : 'Year', value: '2022', meta: 'Retail SaaS' },
      ],
      heroReel: {
        title: zh ? 'Flipos · 品牌动态演示' : 'Flipos · Motion Identity Reel',
        src: '/assets/flipos/vid_01_file.mp4',
        durationLabel: '16:9 · Identity Motion',
      },
      comparisons: [
        {
          title: zh ? '核心动态循环对比' : 'Core Identity Motion Loops',
          leftLabel: 'Motion Loop 01',
          rightLabel: 'Motion Loop 02',
          left: { src: '/assets/flipos/gif_01_GIF2.gif', type: 'image', label: 'Flipos Loop A' },
          right: { src: '/assets/flipos/gif_02_GIF1.gif', type: 'image', label: 'Flipos Loop B' },
        },
      ],
    },

    jollying: {
      id: 'jollying',
      theme: 'paper',
      year: '2021',
      eyebrow: zh ? '产品特性系列动效' : 'Product Feature Series',
      title: zh ? 'Jollying 箱包' : 'Jollying',
      summary: zh
        ? '为新锐箱包品牌打造的系列产品功能特性短动效，直接应用于淘宝电商详情页与品牌视觉系统。'
        : 'Short-form product feature animations tailored for Jollying’s e-commerce pages and brand rollout.',
      credits: 'Design: TaoGraphicDesign · Motion: Ryan',
      tools: 'After Effects · Illustrator',
      stats: [
        { eyebrow: zh ? '动效条目' : 'GIF Loops', value: '24', meta: zh ? '精选展示 12 组' : '12 Curated in Gallery' },
        { eyebrow: zh ? '落地场景' : 'Channel', value: 'E-Com', meta: zh ? '淘宝详情页实装' : 'Taobao Product Pages' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D', meta: 'Product Motion' },
        { eyebrow: zh ? '年份' : 'Year', value: '2021', meta: 'Luggage Brand' },
      ],
      gallery: {
        title: zh ? '产品特性动效矩阵' : 'Product Feature Loops',
        description: zh
          ? '覆盖结构框架、基础款、情侣套装、锁具细节与电商详情页动效。'
          : 'Samples and final e-commerce product feature loops built for Taobao.',
        columns: 3,
        aspect: '4/3',
        items: JOLLYING_GIFS,
      },
    },

    ca22: {
      id: 'ca22',
      theme: 'kinetic',
      year: '2022',
      eyebrow: zh ? '预告片与社媒宣发' : 'Trailer & Campaign',
      title: zh ? 'CA22 宣发预告' : 'Cthulhu Armageddon 2022',
      summary: zh
        ? '为社区角色扮演游戏打造发售预告片、先导片与社媒动态视觉，结合逐帧变形与旋转循环。'
        : 'Launch trailer, teasers, and cel-animated campaign assets for community-driven RPG CA22.',
      credits: 'Illustration: Rio Zhang · Cel & Motion: Ryan',
      tools: 'After Effects · Photoshop',
      stats: [
        { eyebrow: zh ? '视频成片' : 'Trailers', value: '4', meta: 'Trailer & Teasers' },
        { eyebrow: zh ? '动态循环' : 'Loops', value: '4', meta: 'Spin · Transform · Logo' },
        { eyebrow: zh ? '技法' : 'Craft', value: 'Cel', meta: '59fps Morph & 2D' },
        { eyebrow: zh ? '年份' : 'Year', value: '2022', meta: 'Campaign' },
      ],
      chapters: [
        {
          id: 'trailers',
          title: zh ? '预告片与先导片' : 'Trailers & Teasers',
          description: zh ? '发售主预告与系列社媒宣发短片。' : 'Official launch trailer and campaign teasers.',
          assets: [
            { src: '/assets/ca22/vid_04_file.mp4', type: 'video', label: 'Main Trailer' },
            { src: '/assets/ca22/vid_03_file.mp4', type: 'video', label: 'Teaser 03' },
            { src: '/assets/ca22/vid_02_file.mp4', type: 'video', label: 'Teaser 02' },
            { src: '/assets/ca22/vid_01_file.mp4', type: 'video', label: 'Teaser 01' },
          ],
        },
      ],
      gallery: {
        title: zh ? '逐帧与循环资产' : 'Cel & Motion Loops',
        description: zh ? '旋转、形态变换与标志循环动态。' : 'Spin, transform, and logo loop assets.',
        columns: 4,
        aspect: '1/1',
        items: [
          { src: '/assets/ca22/gif_01_logo-3_1_1.gif', type: 'image', label: 'Logo Loop' },
          { src: '/assets/ca22/gif_02_rotate.gif', type: 'image', label: 'Spin' },
          { src: '/assets/ca22/gif_03_change.gif', type: 'image', label: 'Combination' },
          { src: '/assets/ca22/gif_04_59fps_变形动画3.gif', type: 'image', label: '59fps Transform' },
        ],
      },
    },

    'playground-3d': {
      id: 'playground-3d',
      theme: 'kinetic',
      year: zh ? '持续更新' : 'Ongoing',
      eyebrow: zh ? '三维视觉实验' : '3D Visual Lab',
      title: zh ? '3D 实验场' : 'Playground 3D',
      summary: zh
        ? '基于 Cinema 4D 的光影、材质、程序化几何与结构探索实验合集。'
        : 'Ongoing 3D lighting, material, and procedural form experiments crafted in Cinema 4D.',
      tools: 'Cinema 4D · Octane',
      stats: [
        { eyebrow: zh ? '渲染作品' : 'Renders', value: '14', meta: 'Stills & Material Studies' },
        { eyebrow: zh ? '软件' : 'Tool', value: 'C4D', meta: 'Cinema 4D' },
        { eyebrow: zh ? '维度' : 'Medium', value: '3D', meta: 'Lighting & Form' },
        { eyebrow: zh ? '状态' : 'Status', value: 'Live', meta: zh ? '持续更新' : 'Ongoing' },
      ],
      gallery: {
        title: zh ? 'Cinema 4D 实验画廊' : 'Cinema 4D Experiment Gallery',
        description: zh ? '14 张独立光影与材质静帧实验。' : '14 lighting, shader, and geometric form studies.',
        columns: 3,
        aspect: '4/3',
        items: PLAYGROUND_RENDERS,
      },
    },

    'repo-proposals': {
      id: 'repo-proposals',
      theme: 'paper',
      year: '2021–2024',
      eyebrow: zh ? '动态海报与未上线提案' : 'Experiments & Proposals',
      title: zh ? '自由实验与提案库' : 'Creative Repo',
      summary: zh
        ? '收录未上线品牌提案、动态海报与个人自由实验：含 Rhine Lab、SupoSupo、AOJO、PAOPAO FACTORY、ReflexDesign 与 Strikingly。'
        : 'A repository of experiments, motion posters, and unpublished brand proposals including Rhine Lab, SupoSupo, AOJO, and ReflexDesign.',
      stats: [
        { eyebrow: zh ? '收录片段' : 'Clips', value: '16', meta: 'MP4 Experiments' },
        { eyebrow: zh ? '跨度' : 'Span', value: '4 yrs', meta: '2021–2024' },
        { eyebrow: zh ? '类型' : 'Focus', value: 'R&D', meta: 'Posters & Proposals' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D', meta: 'Motion Exploration' },
      ],
      chapters: [
        {
          id: 'brand-proposals',
          title: zh ? '品牌提案与标志实验' : 'Brand Proposals & Logos',
          description: zh
            ? 'Rhine Lab 标志动效、SupoSupo 动画分镜与 AOJO 眼镜品牌动态提案。'
            : 'Rhine Lab logo motion, SupoSupo animatics, and AOJO eyewear proposals.',
          assets: [
            { src: '/assets/repo-proposals/vid_08_file.mp4', type: 'video', label: 'Rhine Lab Logo Motion' },
            { src: '/assets/repo-proposals/vid_04_file.mp4', type: 'video', label: 'SupoSupo Animatics' },
            { src: '/assets/repo-proposals/vid_10_file.mp4', type: 'video', label: 'AOJO Proposal A' },
            { src: '/assets/repo-proposals/vid_06_file.mp4', type: 'video', label: 'AOJO Proposal B' },
          ],
        },
        {
          id: 'posters-loops',
          title: zh ? '动态海报与自由循环' : 'Motion Posters & Loops',
          description: zh
            ? 'PAOPAO FACTORY 动态海报、水流循环、ReflexDesign 与 Strikingly 风格测试。'
            : 'PAOPAO FACTORY posters, water loop, ReflexDesign shorts, and Strikingly studies.',
          assets: [
            { src: '/assets/repo-proposals/vid_13_file.mp4', type: 'video', label: 'PAOPAO FACTORY' },
            { src: '/assets/repo-proposals/vid_03_file.mp4', type: 'video', label: 'Motion Poster 01' },
            { src: '/assets/repo-proposals/vid_11_file.mp4', type: 'video', label: 'ReflexDesign Short' },
            { src: '/assets/repo-proposals/vid_07_file.mp4', type: 'video', label: 'Strikingly Style Study' },
            { src: '/assets/repo-proposals/vid_14_file.mp4', type: 'video', label: 'Water Loop' },
            { src: '/assets/repo-proposals/vid_15_file.mp4', type: 'video', label: 'Kinetic Experiment' },
          ],
        },
      ],
    },
  };

  return map[id] ?? null;
}
