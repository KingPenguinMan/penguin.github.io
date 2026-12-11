export interface NavItem {
  id: string;
  code: string;
  label: string;
  en: string;
  href: string;
}

export const SITE_CONFIG = {
  title: 'PenguinMan',
  brand: 'DIGITAL GARDEN',
  author: 'KingPenguinMan',
  codename: 'Excalibur',
  subtitle: 'Try to be not perfect',
  intro: '命运的齿轮开始转动',
  description: 'KingPenguinMan 的个人博客，记录技术学习、网络安全笔记与生活思考。',
  domain: '128374.xyz',
  url: 'https://128374.xyz',
  since: '2026-03-12',
  github: 'https://github.com/KingPenguinMan',
  douban: 'https://douban.com',
  avatar: 'https://fastly.jsdelivr.net/gh/KingPenguinMan/image-bed/img/%E7%BD%91%E7%AB%99logo.png',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', code: '01', label: '数字花园', en: 'HOME', href: '/' },
  { id: 'notes', code: '02', label: '知识库', en: 'NOTES', href: '/notes' },
  { id: 'archive', code: '03', label: '时间归档', en: 'ARCHIVE', href: '/archive' },
  {
    id: 'reader',
    code: '04',
    label: '深度阅读',
    en: 'READER',
    href: '/notes/heybox-github-actions-telegram-cloudflare',
  },
  { id: 'about', code: '05', label: '关于', en: 'ABOUT', href: '/about' },
];
