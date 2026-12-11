// Extended mock data for Pages 02, 03, 04, 05, 06

export interface FolderNode {
  id: string;
  name: string;
  count: number;
  category?: string;
  children?: { id: string; name: string; slug?: string; tag?: string; count?: number }[];
}

export interface GraphNode {
  id: string;
  label: string;
  slug?: string;
  group: 'core' | 'network' | 'concept' | 'thought';
  radius: number;
  x: number;
  y: number;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export const TAXONOMY_TREE: FolderNode[] = [
  {
    id: 'cat-km',
    name: '知识管理与思维',
    count: 2,
    category: '知识管理',
    children: [
      { id: 'n-1', name: '数字花园的设计哲学', slug: 'digital-garden-philosophy' },
      { id: 'n-4', name: '复杂系统与心智模型演进', slug: 'complex-systems-mental-models' },
    ],
  },
  {
    id: 'cat-net',
    name: '计算机与网络',
    count: 2,
    category: '计算机与网络',
    children: [
      { id: 'n-2', name: 'TCP 状态机与拥塞控制', slug: 'tcp-ip-handshake-state-machine' },
      { id: 'n-6', name: '安卓局域网协议逆向调试', slug: 'lan-game-reverse-engineering' },
    ],
  },
  {
    id: 'cat-arch',
    name: '系统架构与工具',
    count: 2,
    category: '系统架构与工具',
    children: [
      { id: 'n-3', name: 'Actions + Worker 自动化节点', slug: 'heybox-actions-cloudflare-bot' },
      { id: 'n-5', name: '分布式共识：Paxos 到 Raft', slug: 'distributed-consensus-raft-paxos' },
    ],
  },
  {
    id: 'cat-review',
    name: '日常复盘',
    count: 1,
    category: '日常复盘',
    children: [
      { id: 'n-4b', name: '抗脆弱个人学习系统', slug: 'complex-systems-mental-models' },
    ],
  },
];

export const KNOWLEDGE_GRAPH_NODES: GraphNode[] = [
  { id: 'digital-garden-philosophy', label: '数字花园设计哲学', slug: 'digital-garden-philosophy', group: 'core', radius: 13, x: 260, y: 210 },
  { id: 'complex-systems-mental-models', label: '复杂系统与心智模型', slug: 'complex-systems-mental-models', group: 'concept', radius: 11, x: 165, y: 120 },
  { id: 'tcp-ip-handshake-state-machine', label: 'TCP 状态机与拥塞控制', slug: 'tcp-ip-handshake-state-machine', group: 'network', radius: 11, x: 370, y: 140 },
  { id: 'distributed-consensus-raft-paxos', label: '分布式共识 Raft', slug: 'distributed-consensus-raft-paxos', group: 'network', radius: 10, x: 395, y: 270 },
  { id: 'heybox-actions-cloudflare-bot', label: 'Cloudflare 自动化节点', slug: 'heybox-actions-cloudflare-bot', group: 'core', radius: 10, x: 260, y: 335 },
  { id: 'lan-game-reverse-engineering', label: '局域网协议逆向调试', slug: 'lan-game-reverse-engineering', group: 'network', radius: 9, x: 125, y: 290 },
  { id: 'concept-evergreen', label: '常青笔记 Evergreen', group: 'concept', radius: 7, x: 130, y: 195 },
  { id: 'concept-backlinks', label: '双向链接图谱', group: 'thought', radius: 8, x: 235, y: 95 },
  { id: 'concept-entropy', label: '信息熵与反脆弱', group: 'thought', radius: 7, x: 75, y: 135 },
  { id: 'concept-zero-trust', label: '零信任安全边界', group: 'network', radius: 7, x: 435, y: 200 },
  { id: 'concept-edge-worker', label: '边缘计算 Serverless', group: 'core', radius: 7, x: 355, y: 365 },
  { id: 'concept-anki', label: '间隔重复 Anki', group: 'thought', radius: 7, x: 170, y: 375 },
];

export const KNOWLEDGE_GRAPH_EDGES: GraphEdge[] = [
  { source: 'digital-garden-philosophy', target: 'complex-systems-mental-models' },
  { source: 'digital-garden-philosophy', target: 'concept-evergreen' },
  { source: 'digital-garden-philosophy', target: 'concept-backlinks' },
  { source: 'digital-garden-philosophy', target: 'heybox-actions-cloudflare-bot' },
  { source: 'digital-garden-philosophy', target: 'concept-anki' },
  { source: 'complex-systems-mental-models', target: 'concept-entropy' },
  { source: 'complex-systems-mental-models', target: 'concept-backlinks' },
  { source: 'complex-systems-mental-models', target: 'distributed-consensus-raft-paxos' },
  { source: 'tcp-ip-handshake-state-machine', target: 'distributed-consensus-raft-paxos' },
  { source: 'tcp-ip-handshake-state-machine', target: 'lan-game-reverse-engineering' },
  { source: 'tcp-ip-handshake-state-machine', target: 'concept-zero-trust' },
  { source: 'tcp-ip-handshake-state-machine', target: 'digital-garden-philosophy' },
  { source: 'distributed-consensus-raft-paxos', target: 'concept-zero-trust' },
  { source: 'heybox-actions-cloudflare-bot', target: 'concept-edge-worker' },
  { source: 'heybox-actions-cloudflare-bot', target: 'tcp-ip-handshake-state-machine' },
  { source: 'lan-game-reverse-engineering', target: 'concept-evergreen' },
  { source: 'concept-anki', target: 'concept-evergreen' },
];

// ==================== PAGE 03: THOUGHTS STREAM ====================
export interface RichThought {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  mood: '灵感' | '碎念' | '探索' | '摘录' | '技术';
  content: string;
  quote?: { text: string; author: string };
  tags: string[];
  hasMindmap?: boolean;
  wordCount: number;
}

export const INITIAL_THOUGHTS_STREAM: RichThought[] = [
  {
    id: 'th-1',
    date: '2026-12-10',
    time: '22:42',
    mood: '灵感',
    content:
      '阅读的本质不是线性搬运信息，而是刻意制造认知碰撞：打破旧连接，重建新连接，让离散知识点在双链网络里真正涌现出新观点。',
    tags: ['知识管理', '日常复盘', 'AI探索'],
    hasMindmap: true,
    wordCount: 62,
  },
  {
    id: 'th-2',
    date: '2026-12-09',
    time: '19:18',
    mood: '摘录',
    content:
      '今天重新审视自己的博客与笔记库。与其把文章当成“必须完美才能发布”的印刷品，不如把它当成一座随时修剪、随时嫁接的数字花园。',
    quote: {
      text: 'The garden is a process, not a product. 思想需要公开生长的土壤，而不是冰冷的归档柜。',
      author: 'Maggie Appleton · Digital Gardening',
    },
    tags: ['知识管理', '读书笔记'],
    wordCount: 94,
  },
  {
    id: 'th-3',
    date: '2026-12-08',
    time: '23:30',
    mood: '技术',
    content:
      '重构了 RSS 订阅聚合流与本地 Anki 制卡脚本，顺手把 Cloudflare Worker 的错误告警接入 Telegram Bot。自动化把注意力从琐碎操作里解放出来，爽感拉满。',
    tags: ['自动化工作流', '系统架构'],
    wordCount: 78,
  },
  {
    id: 'th-4',
    date: '2026-12-07',
    time: '11:20',
    mood: '探索',
    content:
      '排查一次诡异的跨网段连接超时时，Wireshark 抓包一眼定位到半开连接与 MSS 协商问题。越是高层抽象泛滥的时代，底层网络与操作系统直觉越值钱。',
    tags: ['网络空间安全', '计算机科学'],
    wordCount: 74,
  },
  {
    id: 'th-5',
    date: '2026-12-05',
    time: '20:05',
    mood: '碎念',
    content:
      'Try to be not perfect. 周末把卡了半个月的几个小项目都做了最小闭环上线，发现 80% 的焦虑其实来自“还没动手就想设计终极架构”。',
    tags: ['日常复盘'],
    wordCount: 68,
  },
  {
    id: 'th-6',
    date: '2026-12-03',
    time: '16:40',
    mood: '技术',
    content:
      '测试用本地 IndexedDB 存储高清背景壁纸 Blob，配合 CSS 变量 `--card-opacity` 实现毛玻璃实时调节，完全绕开了 localStorage 的 5MB 瓶颈。',
    tags: ['系统架构', 'AI探索'],
    wordCount: 72,
  },
];

// ==================== PAGE 04: IMMERSIVE READER ARTICLES ====================
export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: { title: string; body: string; tone: 'amber' | 'cyan' };
  code?: { language: string; filename: string; content: string };
  wikiLinks?: { label: string; slug: string }[];
}

export interface MarginaliaItem {
  id: string;
  anchor: string;
  title: string;
  body: string;
  tag: string;
  relatedSlug?: string;
}

export interface FullArticle {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  status: 'evergreen' | 'budding' | 'seedling';
  sections: ArticleSection[];
  backlinks: { slug: string; title: string; context: string }[];
  marginalia: MarginaliaItem[];
}

export const FULL_ARTICLES: Record<string, FullArticle> = {
  'digital-garden-philosophy': {
    slug: 'digital-garden-philosophy',
    title: '从线性积累到网状涌现：数字花园的设计哲学',
    subtitle: '构建面向长期复利的个人知识操作系统与双向链接网络',
    date: '2026-12-10',
    readTime: '8 min read',
    category: '知识管理',
    tags: ['知识管理', 'AI探索', '日常复盘'],
    status: 'evergreen',
    sections: [
      {
        id: 'sec-linear-to-network',
        heading: '1. 范式转移：从时间流到拓扑网络',
        paragraphs: [
          '传统的博客平台本质上是按时间倒序排列的“流水账”：一篇倾注心血写就的长文，在发布一周后就会迅速沉入归档深处，既难以被读者重新发现，也很难与作者半年后的新思考建立联系。',
          '数字花园（Digital Garden）提出了一种截然不同的信息架构——知识不再受限于发布日期，而是按照主题拓扑、成熟度（Seedling → Budding → Evergreen）与双向链接自然生长。',
        ],
        callout: {
          title: '核心洞察 // EVERGREEN PRINCIPLE',
          body: '好的笔记不是一次性的“快照”，而是持续演进的“活文档”。每当你在一个新场景中重新引用旧概念，这条知识的神经网络权重就会随之增强。',
          tone: 'amber',
        },
      },
      {
        id: 'sec-atomic-notes',
        heading: '2. 原子化概念与双向链接引擎',
        paragraphs: [
          '要让知识网络真正产生“涌现性”，单篇笔记需要保持适度的原子化：聚焦一个清晰的核心概念或工程问题，再用显式的双向链接将其与上下游原理连接起来。',
          '例如，在梳理分布式系统或网络协议时，我们可以通过轻量化图谱索引实时计算每个节点的入链与出链关系，自动暴露出知识体系中的“孤岛”与“枢纽”。',
        ],
        code: {
          language: 'TYPESCRIPT',
          filename: 'lib/graph-index.ts',
          content: `interface KnowledgeNode {
  slug: string;
  maturity: 'seedling' | 'budding' | 'evergreen';
  outboundLinks: string[];
}

export function computeBacklinks(nodes: KnowledgeNode[]) {
  const index = new Map<string, Set<string>>();

  for (const node of nodes) {
    for (const target of node.outboundLinks) {
      if (!index.has(target)) index.set(target, new Set());
      index.get(target)!.add(node.slug);
    }
  }
  return Object.fromEntries(
    Array.from(index.entries()).map(([k, v]) => [k, Array.from(v)])
  );
}`,
        },
        wikiLinks: [
          { label: '复杂系统与心智模型演进', slug: 'complex-systems-mental-models' },
          { label: 'TCP 状态机与拥塞控制', slug: 'tcp-ip-handshake-state-machine' },
        ],
      },
      {
        id: 'sec-capture-distill',
        heading: '3. 捕获、沉淀与公开迭代的闭环',
        paragraphs: [
          '数字花园的高效运转依赖一条低摩擦的输入输出管道：灵感出现时先落入「随想流」完成秒级捕获，避免打断当前心流；每周复盘时将高频出现的碎片提炼为结构化笔记，并挂接到知识图谱中。',
          '当你不再被“必须写出一篇滴水不漏的宏大综述”所束缚，写作频率与思考深度反而会同步跃升——这正是 “Try to be not perfect” 在知识工程中的最佳注脚。',
        ],
      },
      {
        id: 'sec-cyber-minimalism',
        heading: '4. 视觉克制与内容呼吸感',
        paragraphs: [
          '科技感并不等于花哨的特效堆砌。真正优秀的阅读界面应当在深邃背景与微弱网格中保持极高的排版秩序：用等宽字体承载元数据与索引，用宽松行高与柔和毛玻璃保护长文阅读时的专注力。',
          '让视觉退居幕后，让思想本身发光。',
        ],
      },
    ],
    backlinks: [
      {
        slug: 'complex-systems-mental-models',
        title: '复杂系统与心智模型演进：构建抗脆弱的知识网络',
        context: '引用了本文关于“常青笔记成熟度模型与正反馈回路”的论述。',
      },
      {
        slug: 'heybox-actions-cloudflare-bot',
        title: 'GitHub Actions + Cloudflare Worker 打造零成本自动化节点',
        context: '在工作流章节中关联了低摩擦信息捕获管道的设计思路。',
      },
      {
        slug: 'tcp-ip-handshake-state-machine',
        title: '计算机网络与协议复盘：TCP 状态机与拥塞控制',
        context: '采用本文提出的“原子化概念 + 状态图”模板完成结构化复盘。',
      },
    ],
    marginalia: [
      {
        id: 'm-1',
        anchor: '§1 拓扑网络',
        title: '为什么时间流会扼杀复利？',
        body: '信息流算法奖励“新鲜度”而非“耐久性”，而个人知识库恰恰需要反其道而行之——奖励被反复验证与高频引用的常青节点。',
        tag: '批注',
      },
      {
        id: 'm-2',
        anchor: '§2 双向链接',
        title: '关联概念：知识图谱枢纽',
        body: '当一篇笔记的反链数超过 8 条时，它往往已经演化为跨领域的心智锚点，值得单独提炼为专题 MOC（Map of Content）。',
        tag: '概念浮窗',
        relatedSlug: 'complex-systems-mental-models',
      },
      {
        id: 'm-3',
        anchor: '§3 闭环管道',
        title: '实践建议：每周 20 分钟园艺日',
        body: '固定每周日晚清理一次随想碎片，把 3 条有价值的想法合并进现有笔记，比突击写长文更可持续。',
        tag: '工作流',
      },
    ],
  },
};

export function getArticleBySlug(slug: string): FullArticle {
  if (FULL_ARTICLES[slug]) return FULL_ARTICLES[slug];

  // Rich generated fallback for all other mock note slugs so every card opens a full deep-reading experience
  const titles: Record<string, { title: string; cat: string; tags: string[]; date: string; readTime: string }> = {
    'tcp-ip-handshake-state-machine': {
      title: '计算机网络与协议复盘：TCP 状态机与拥塞控制',
      cat: '计算机与网络',
      tags: ['计算机科学', '网络空间安全', '系统架构'],
      date: '2026-12-09',
      readTime: '12 min read',
    },
    'heybox-actions-cloudflare-bot': {
      title: 'GitHub Actions + Cloudflare Worker 打造零成本自动化节点',
      cat: '系统架构与工具',
      tags: ['自动化工作流', '系统架构', '网络空间安全'],
      date: '2026-12-07',
      readTime: '10 min read',
    },
    'complex-systems-mental-models': {
      title: '复杂系统与心智模型演进：构建抗脆弱的知识网络',
      cat: '日常复盘',
      tags: ['AI探索', '日常复盘', '知识管理'],
      date: '2026-12-05',
      readTime: '7 min read',
    },
    'distributed-consensus-raft-paxos': {
      title: '分布式共识机制演进：从 Paxos 推导到 Raft 工程落地',
      cat: '系统架构与工具',
      tags: ['计算机科学', '系统架构'],
      date: '2026-12-02',
      readTime: '15 min read',
    },
    'lan-game-reverse-engineering': {
      title: '逆向调试实录：修复十年前安卓局域网联机协议兼容性',
      cat: '计算机与网络',
      tags: ['逆向调试', '网络空间安全', '计算机科学'],
      date: '2026-11-28',
      readTime: '11 min read',
    },
  };

  const info = titles[slug] || {
    title: '系统架构与数字花园专题笔记',
    cat: '知识管理',
    tags: ['系统架构', '知识管理'],
    date: '2026-12-10',
    readTime: '8 min read',
  };

  return {
    slug,
    title: info.title,
    subtitle: '结构化工程笔记 · 双向链接持续演进中',
    date: info.date,
    readTime: info.readTime,
    category: info.cat,
    tags: info.tags,
    status: 'budding',
    sections: [
      {
        id: 'sec-context',
        heading: '1. 问题背景与核心模型',
        paragraphs: [
          `本文围绕「${info.title}」展开系统化拆解，从底层约束条件、协议边界与工程权衡三个维度梳理关键机制，并将其纳入数字花园的长期知识拓扑。`,
          '在实际工程排障与系统设计中，最有效的抓手往往不是死记配置参数，而是建立清晰的状态转移模型与可观测性指标。',
        ],
        callout: {
          title: '工程备忘 // KEY TAKEAWAY',
          body: '先通过最小复现实验验证假设，再将排障路径抽象为可复用清单与自动化脚本，才能让一次排错产生长期复利。',
          tone: 'amber',
        },
      },
      {
        id: 'sec-implementation',
        heading: '2. 关键实现与诊断脚本',
        paragraphs: [
          '通过将核心检查逻辑封装成幂等、可观测的 CLI 或边缘函数，我们可以在几秒内完成状态探测、异常重试与结构化日志输出。',
        ],
        code: {
          language: 'BASH',
          filename: 'scripts/probe-node.sh',
          content: `# 探测节点状态与握手时延
curl -sS -o /dev/null -w "dns:%{time_namelookup}s tls:%{time_appconnect}s total:%{time_total}s\\n" \\
  https://128374.xyz/

# 校验服务状态机与端口监听
ss -tanp | awk 'NR==1 || /LISTEN|ESTAB|TIME-WAIT/'`,
        },
        wikiLinks: [
          { label: '从线性积累到网状涌现：数字花园的设计哲学', slug: 'digital-garden-philosophy' },
        ],
      },
      {
        id: 'sec-reflection',
        heading: '3. 复盘与延伸思考',
        paragraphs: [
          '每一次深入底层协议或系统源码的实践，都会反过来丰富我们的心智模型。随着后续新项目的演进，本笔记仍会持续补充实战案例与反链关联。',
        ],
      },
    ],
    backlinks: [
      {
        slug: 'digital-garden-philosophy',
        title: '从线性积累到网状涌现：数字花园的设计哲学',
        context: '作为知识库核心工程实践案例被主目录引用。',
      },
    ],
    marginalia: [
      {
        id: 'gm-1',
        anchor: '§1 核心模型',
        title: '第一性原理排查法',
        body: '面对复杂黑盒故障时，沿数据流方向逐层二分（应用层 → 传输层 → 网络层）永远是最快收敛根因的策略。',
        tag: '边注',
      },
      {
        id: 'gm-2',
        anchor: '§2 诊断脚本',
        title: '关联阅读：自动化工作流',
        body: '可将日常诊断命令收拢为统一工具箱，结合 GitHub Actions 定期巡检。',
        tag: '关联概念',
        relatedSlug: 'heybox-actions-cloudflare-bot',
      },
    ],
  };
}

// ==================== PAGE 05: MEDIA & TOOLS ARCHIVE ====================
export type ArchiveCategory = 'books' | 'movies' | 'music' | 'tools';

export interface MediaItem {
  id: string;
  category: 'books' | 'movies' | 'music';
  title: string;
  creator: string;
  year: string;
  rating: number; // 1 - 5
  tags: string[];
  review: string;
  accentFrom: string;
  accentTo: string;
  code: string;
}

export interface ToolItem {
  id: string;
  name: string;
  tagline: string;
  insight: string;
  tags: string[];
  accent: 'cyan' | 'purple' | 'emerald' | 'amber';
  iconKey: 'obsidian' | 'anki' | 'neovim' | 'raycast' | 'wireshark' | 'cloudflare';
}

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'bk-1',
    category: 'books',
    title: '哥德尔、艾舍尔、巴赫',
    creator: '侯世达 (Douglas Hofstadter)',
    year: '2026-11 读完',
    rating: 5,
    tags: ['认知科学', '形式系统', '硬核'],
    review: '关于自指、递归与意识涌现的旷世奇书，常读常新，彻底重塑了我对符号系统与智能边界的理解。',
    accentFrom: '#0ea5e9',
    accentTo: '#6366f1',
    code: 'GEB // 01',
  },
  {
    id: 'bk-2',
    category: 'books',
    title: '黑客与画家',
    creator: 'Paul Graham',
    year: '2026-09 读完',
    rating: 5,
    tags: ['工程哲学', '创造力', '编程'],
    review: '极客精神的启蒙之作：写代码本质上和绘画一样，是在不断试错与打磨中创造优美的作品。',
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
    code: 'H&P // 02',
  },
  {
    id: 'bk-3',
    category: 'books',
    title: '数据密集型应用系统设计',
    creator: 'Martin Kleppmann',
    year: '2026-07 读完',
    rating: 5,
    tags: ['分布式', '系统架构', '必读'],
    review: '后端与分布式领域的圣经。把存储引擎、复制、分区与一致性讲得透彻而克制，每次架构评审都会回来翻。',
    accentFrom: '#10b981',
    accentTo: '#0284c7',
    code: 'DDIA // 03',
  },
  {
    id: 'mv-1',
    category: 'movies',
    title: '银翼杀手 2049',
    creator: '丹尼斯·维伦纽瓦',
    year: '2026-10 重温',
    rating: 5,
    tags: ['赛博朋克', '科幻美学', '摄影'],
    review: '赛博极简与宏大孤独感的视觉巅峰。每一帧光影、雾气与低频合成器配乐都让人沉浸到失语。',
    accentFrom: '#f59e0b',
    accentTo: '#0ea5e9',
    code: 'BR49 // 04',
  },
  {
    id: 'mv-2',
    category: 'movies',
    title: '降临 (Arrival)',
    creator: '丹尼斯·维伦纽瓦',
    year: '2026-08 观看',
    rating: 5,
    tags: ['语言学', '时间观', '科幻'],
    review: '语言重塑思维，非线性时间观带来极强的宿命美感与温柔力量，最浪漫的硬科幻之一。',
    accentFrom: '#38bdf8',
    accentTo: '#1e293b',
    code: 'ARRV // 05',
  },
  {
    id: 'mv-3',
    category: 'movies',
    title: '黑客帝国 (The Matrix)',
    creator: '沃卓斯基姐妹',
    year: '2026-05 重温',
    rating: 5,
    tags: ['数字哲学', '经典', '动作'],
    review: '绿色代码雨与缸中之脑的永恒隐喻，二十多年后再看依然是互联网时代最具预见性的哲学寓言。',
    accentFrom: '#10b981',
    accentTo: '#064e3b',
    code: 'MTRX // 06',
  },
  {
    id: 'mu-1',
    category: 'music',
    title: 'Random Access Memories',
    creator: 'Daft Punk',
    year: '2026 循环',
    rating: 5,
    tags: ['电子', '复古未来', '编码配乐'],
    review: '合成器与真实乐器完美融合的复古未来主义神专，深夜写代码和调试架构时的最佳心流催化剂。',
    accentFrom: '#f59e0b',
    accentTo: '#a855f7',
    code: 'RAM // 07',
  },
  {
    id: 'mu-2',
    category: 'music',
    title: 'Interstellar (OST)',
    creator: 'Hans Zimmer',
    year: '2026 循环',
    rating: 5,
    tags: ['原声带', '管风琴', '深空'],
    review: '管风琴响起的一瞬间仿佛置身宇宙奇点，非常适合用来进入深度长文写作与架构思考状态。',
    accentFrom: '#00f0ff',
    accentTo: '#3b82f6',
    code: 'OST // 08',
  },
];

export const TOOL_ITEMS: ToolItem[] = [
  {
    id: 'tl-1',
    name: 'Obsidian',
    tagline: '双链知识库中枢',
    insight: '本地纯 Markdown + 双向链接图谱，真正属于自己的永久数字花园底层容器。',
    tags: ['知识管理', '双链', '本地优先'],
    accent: 'purple',
    iconKey: 'obsidian',
  },
  {
    id: 'tl-2',
    name: 'Anki',
    tagline: '间隔重复记忆引擎',
    insight: '配合 FSRS 算法把容易遗忘的网络协议细节与安全命令沉淀为肌肉记忆。',
    tags: ['间隔重复', '学习系统'],
    accent: 'cyan',
    iconKey: 'anki',
  },
  {
    id: 'tl-3',
    name: 'Neovim',
    tagline: '极速终端代码编辑器',
    insight: '全键盘无鼠标编辑流 + LSP 补全，毫秒级启动让远程服务器排障如履平地。',
    tags: ['终端', '效率', '开发'],
    accent: 'emerald',
    iconKey: 'neovim',
  },
  {
    id: 'tl-4',
    name: 'Raycast',
    tagline: '全能指令启动器',
    insight: '剪贴板历史、脚本命令与快捷窗口管理一应俱全，彻底重构桌面交互效率。',
    tags: ['效率工具', '启动器'],
    accent: 'amber',
    iconKey: 'raycast',
  },
  {
    id: 'tl-5',
    name: 'Wireshark',
    tagline: '网络协议显微镜',
    insight: '排查 TLS 握手、TCP 重传与局域网广播异常时最诚实的底层真相来源。',
    tags: ['网络安全', '抓包分析'],
    accent: 'cyan',
    iconKey: 'wireshark',
  },
  {
    id: 'tl-6',
    name: 'Cloudflare Workers',
    tagline: '全球边缘无服务器节点',
    insight: '零运维托管 Telegram Bot、RSS 聚合与轻量 API，个人极客的宝藏基础设施。',
    tags: ['边缘计算', '自动化'],
    accent: 'amber',
    iconKey: 'cloudflare',
  },
];

export const MONTHLY_ARCHIVE_CHART = [
  { month: 'Jul', books: 2, movies: 1, tools: 2 },
  { month: 'Aug', books: 3, movies: 2, tools: 1 },
  { month: 'Sep', books: 4, movies: 1, tools: 3 },
  { month: 'Oct', books: 3, movies: 2, tools: 2 },
  { month: 'Nov', books: 3, movies: 2, tools: 2 },
  { month: 'Dec', books: 3, movies: 1, tools: 2 },
];

// ==================== PAGE 06: ABOUT & NOW ====================
export const SKILL_RADAR_DATA = [
  { subject: '网络安全', score: 88, fullMark: 100 },
  { subject: '系统架构', score: 84, fullMark: 100 },
  { subject: '前端工程', score: 82, fullMark: 100 },
  { subject: '自动化运维', score: 90, fullMark: 100 },
  { subject: '逆向调试', score: 76, fullMark: 100 },
  { subject: '知识沉淀', score: 92, fullMark: 100 },
];

export const TIMELINE_NODES = [
  {
    date: '2026.12',
    tag: 'NOW',
    title: '构建 DIGITAL GARDEN v3.2 知识终端',
    description:
      '基于 Next.js App Router + Tailwind + IndexedDB 外观引擎重构个人数字花园，打通双链知识图谱、闪念时间流与自定义壁纸体验。',
  },
  {
    date: '2026.11',
    tag: 'AUTOMATION',
    title: '落地 GitHub Actions + Cloudflare 边缘自动化闭环',
    description:
      '设计并开源了高可用定时任务与 Telegram Bot 远程指令工作流，实现了零服务器成本的个人自动化运维体系。',
  },
  {
    date: '2026.07',
    tag: 'REVERSE',
    title: '深度逆向修复复古安卓局域网联机协议',
    description:
      '通过抓包分析、Smali 字节码逆向与重打包调试，成功复活十年前经典局域网游戏，沉淀完整逆向排查方法论。',
  },
  {
    date: '2026.03',
    tag: 'ORIGIN',
    title: '启航 128374.xyz · 命运的齿轮开始转动',
    description:
      '种下个人数字花园的第一颗种子，确立 “Try to be not perfect” 的持续迭代信条，系统记录技术探索、网络安全与思考复盘。',
  },
];

export const CONNECT_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/KingPenguinMan',
    href: 'https://github.com/KingPenguinMan',
    copyValue: 'https://github.com/KingPenguinMan',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@KingPenguinMan',
    href: 'https://t.me',
    copyValue: '@KingPenguinMan',
  },
  {
    id: 'rss',
    label: 'RSS / Atom Feed',
    value: '128374.xyz/atom.xml',
    href: 'https://128374.xyz/atom.xml',
    copyValue: 'https://128374.xyz/atom.xml',
  },
  {
    id: 'pgp',
    label: 'PGP Fingerprint',
    value: '0x7F9A 4C2E 8B1D EXCA',
    copyValue: '0x7F9A4C2E8B1DEXCA',
  },
  {
    id: 'email',
    label: 'Email',
    value: 'hello@128374.xyz',
    href: 'mailto:hello@128374.xyz',
    copyValue: 'hello@128374.xyz',
  },
];

export const SYSTEM_ENV_SPECS = [
  { key: 'OS', val: 'Windows 11 + Kali Linux (WSL2)' },
  { key: 'EDITOR', val: 'Neovim / VS Code + Antigravity' },
  { key: 'VAULT', val: 'Obsidian + Git Auto Sync' },
  { key: 'RUNTIME', val: 'Node.js / Python / TypeScript' },
  { key: 'EDGE', val: 'Cloudflare Workers + GitHub Actions' },
  { key: 'DOMAIN', val: '128374.xyz (TLS 1.3 Strict)' },
];
