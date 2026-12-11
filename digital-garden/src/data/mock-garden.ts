export interface NavItem {
  id: string;
  code: string;
  label: string;
  en: string;
  href: string;
}

export interface GardenNote {
  slug: string;
  prefix: string;
  title: string;
  excerpt: string;
  updatedAt: string;
  readTime: string;
  category: string;
  tags: string[];
  backlinks: number;
  views: number;
  status: 'seedling' | 'budding' | 'evergreen';
}

export interface CasualThought {
  id: string;
  timestamp: string;
  content: string;
  mood: '灵感' | '碎念' | '探索' | '摘录' | '技术';
  tags: string[];
  hasDiagram?: boolean;
}

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface SyncRecord {
  id: string;
  title: string;
  slug: string;
  action: 'UPDATED' | 'LINKED' | 'CAPTURED' | 'PUBLISHED';
  relativeTime: string;
  meta: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', code: '01', label: '数字花园', en: 'HOME', href: '/' },
  { id: 'notes', code: '02', label: '知识库', en: 'NOTES', href: '/notes' },
  { id: 'thoughts', code: '03', label: '随想流', en: 'THOUGHTS', href: '/thoughts' },
  { id: 'reader', code: '04', label: '深度阅读', en: 'READER', href: '/notes/heybox-github-actions-telegram-cloudflare' },
  { id: 'archive', code: '05', label: '书影音', en: 'ARCHIVE', href: '/archive' },
  { id: 'about', code: '06', label: '关于', en: 'ABOUT', href: '/about' },
];

export const GARDEN_TELEMETRY = [
  { key: 'notes', label: 'Notes', zh: '结构化笔记', value: '428', delta: '+12 本月', accent: 'cyan' as const },
  { key: 'backlinks', label: 'Backlinks', zh: '双向链接', value: '1,354', delta: '3.16 / 篇', accent: 'purple' as const },
  { key: 'thoughts', label: 'Thoughts', zh: '灵感碎片', value: '162', delta: '+8 本周', accent: 'amber' as const },
  { key: 'activeDays', label: 'Active Days', zh: '持续生长', value: '312', delta: '连续 19 天', accent: 'emerald' as const },
];

export const POPULAR_TAGS = [
  { name: '计算机科学', count: 84 },
  { name: '网络空间安全', count: 62 },
  { name: 'AI探索', count: 51 },
  { name: '系统架构', count: 47 },
  { name: '日常复盘', count: 39 },
  { name: '知识管理', count: 34 },
  { name: '自动化工作流', count: 28 },
  { name: '逆向调试', count: 19 },
];

export const LATEST_NOTES: GardenNote[] = [
  {
    slug: 'digital-garden-philosophy',
    prefix: '[核心]',
    title: '从线性积累到网状涌现：数字花园的设计哲学',
    excerpt:
      '告别按时间倒序沉底的传统博客，通过常青笔记、原子化概念与双向链接网络，让碎片思考在长期迭代中产生复利涌现。',
    updatedAt: '2026-12-10 23:20',
    readTime: '8 min',
    category: '知识管理',
    tags: ['知识管理', 'AI探索', '日常复盘'],
    backlinks: 14,
    views: 1240,
    status: 'evergreen',
  },
  {
    slug: 'tcp-ip-handshake-state-machine',
    prefix: '[网络]',
    title: '计算机网络与协议复盘：TCP 状态机与拥塞控制',
    excerpt:
      '结合 Wireshark 抓包与 Linux 内核源码，系统梳理三次握手、四次挥手、TIME_WAIT 复用以及 BBR 拥塞控制算法的工程权衡。',
    updatedAt: '2026-12-09 19:45',
    readTime: '12 min',
    category: '计算机与网络',
    tags: ['计算机科学', '网络空间安全', '系统架构'],
    backlinks: 9,
    views: 980,
    status: 'evergreen',
  },
  {
    slug: 'heybox-actions-cloudflare-bot',
    prefix: '[自动]',
    title: 'GitHub Actions + Cloudflare Worker 打造零成本自动化节点',
    excerpt:
      '利用定时工作流、边缘无服务器函数与 Telegram Bot 指令通道，构建高可用且带异常补签机制的个人自动化运维闭环。',
    updatedAt: '2026-12-07 21:10',
    readTime: '10 min',
    category: '系统架构与工具',
    tags: ['自动化工作流', '系统架构', '网络空间安全'],
    backlinks: 6,
    views: 842,
    status: 'budding',
  },
  {
    slug: 'complex-systems-mental-models',
    prefix: '[概念]',
    title: '复杂系统与心智模型演进：构建抗脆弱的知识网络',
    excerpt:
      '从信息熵、反馈回路与涌现性视角重新审视个人学习系统，避免陷入“收藏即学会”的伪勤奋陷阱。',
    updatedAt: '2026-12-05 16:30',
    readTime: '7 min',
    category: '日常复盘',
    tags: ['AI探索', '日常复盘', '知识管理'],
    backlinks: 11,
    views: 765,
    status: 'budding',
  },
  {
    slug: 'distributed-consensus-raft-paxos',
    prefix: '[演进]',
    title: '分布式共识机制演进：从 Paxos 推导到 Raft 工程落地',
    excerpt:
      '拆解 Leader 选举、日志复制与安全性证明，探讨在网络分区与脑裂场景下的一致性边界。',
    updatedAt: '2026-12-02 14:15',
    readTime: '15 min',
    category: '系统架构与工具',
    tags: ['计算机科学', '系统架构'],
    backlinks: 8,
    views: 690,
    status: 'evergreen',
  },
  {
    slug: 'lan-game-reverse-engineering',
    prefix: '[逆向]',
    title: '逆向调试实录：修复十年前安卓局域网联机协议兼容性',
    excerpt:
      '从 Smali 反编译定位广播套接字异常，到重打包签名与真机验证，完整记录一次复古局域网游戏的复活过程。',
    updatedAt: '2026-11-28 22:05',
    readTime: '11 min',
    category: '计算机与网络',
    tags: ['逆向调试', '网络空间安全', '计算机科学'],
    backlinks: 5,
    views: 615,
    status: 'seedling',
  },
];

export const CASUAL_THOUGHTS: CasualThought[] = [
  {
    id: 't-01',
    timestamp: '12-10 22:42',
    content: '阅读的本质不是线性存储，而是打破原有预期、建立新的突触连接；只有当新概念与旧笔记发生碰撞时，洞察才会真正涌现。',
    mood: '灵感',
    tags: ['知识管理', '日常复盘'],
    hasDiagram: true,
  },
  {
    id: 't-02',
    timestamp: '12-09 19:18',
    content: '摘录：“The garden is a process, not a product.” 好的数字花园不追求一次写完的完美，而是允许半成品在阳光下持续生长。',
    mood: '摘录',
    tags: ['知识管理'],
  },
  {
    id: 't-03',
    timestamp: '12-08 23:30',
    content: '重构了 RSS 信息聚合流与本地 Anki 卡片导入脚本，把每天碎片时间刷信息流改成主动消费高质量长文，焦虑感明显下降。',
    mood: '技术',
    tags: ['自动化工作流', 'AI探索'],
  },
  {
    id: 't-04',
    timestamp: '12-07 11:20',
    content: '在排查 TLS 握手超时问题时再次体会到：底层协议原理永远是工程排障最锋利的手术刀。',
    mood: '探索',
    tags: ['网络空间安全', '计算机科学'],
  },
  {
    id: 't-05',
    timestamp: '12-05 20:05',
    content: '周末复盘：Try to be not perfect。先跑通最小闭环，再持续迭代打磨，比在脑海里空想完美架构更有力量。',
    mood: '碎念',
    tags: ['日常复盘'],
  },
];

export const RECENT_SYNCS: SyncRecord[] = [
  {
    id: 's-1',
    title: '从线性积累到网状涌现：数字花园的设计哲学',
    slug: 'digital-garden-philosophy',
    action: 'UPDATED',
    relativeTime: '2 小时前',
    meta: '+3 双向链接 · 补充常青笔记模型',
  },
  {
    id: 's-2',
    title: '计算机网络与协议复盘：TCP 状态机与拥塞控制',
    slug: 'tcp-ip-handshake-state-machine',
    action: 'LINKED',
    relativeTime: '昨天 19:45',
    meta: '关联至《分布式共识机制演进》',
  },
  {
    id: 's-3',
    title: 'RSS 订阅聚合流与本地 Anki 自动化脚本笔记',
    slug: 'heybox-actions-cloudflare-bot',
    action: 'CAPTURED',
    relativeTime: '2 天前',
    meta: '新增 1 条技术灵感碎片',
  },
  {
    id: 's-4',
    title: '复杂系统与心智模型演进：构建抗脆弱的知识网络',
    slug: 'complex-systems-mental-models',
    action: 'PUBLISHED',
    relativeTime: '5 天前',
    meta: '状态晋升：Seedling → Budding',
  },
];

// Deterministic 22-week (154 days) heatmap ending on 2026-12-11
export function generateGrowthHeatmap(): HeatmapDay[] {
  const days: HeatmapDay[] = [];
  const end = new Date('2026-12-11T00:00:00Z');
  const totalDays = 22 * 7; // 22 columns x 7 rows

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(end.getTime() - i * 86400000);
    const iso = d.toISOString().slice(0, 10);
    // Deterministic pseudo-random wave with higher density in recent weeks
    const seed = (i * 2654435761) >>> 0;
    const norm = (seed % 100) / 100;
    const recencyBoost = i < 42 ? 0.16 : 0;
    const score = norm + recencyBoost;

    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let count = 0;
    if (score > 0.92) {
      level = 4;
      count = 7 + (seed % 5);
    } else if (score > 0.74) {
      level = 3;
      count = 4 + (seed % 3);
    } else if (score > 0.52) {
      level = 2;
      count = 2 + (seed % 2);
    } else if (score > 0.3) {
      level = 1;
      count = 1;
    }

    days.push({ date: iso, count, level });
  }
  return days;
}

export const GROWTH_HEATMAP_DATA: HeatmapDay[] = generateGrowthHeatmap();
