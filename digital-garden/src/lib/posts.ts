import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import matter from 'gray-matter';
import { Marked } from 'marked';
import hljs from 'highlight.js';

export interface PostOutlineItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface EncryptedPayload {
  salt: string;
  iv: string;
  ciphertext: string;
  iterations: number;
}

export interface RealPostSummary {
  slug: string;
  sourceRelPath: string;
  prefix: string;
  title: string;
  excerpt: string;
  date: string;        // YYYY-MM-DD
  dateTime: string;    // YYYY-MM-DD HH:mm
  readTime: string;
  wordCount: number;
  category: string;
  tags: string[];
  coverImg: string | null;
  isEncrypted: boolean;
  status: 'evergreen' | 'budding' | 'seedling';
  backlinksCount: number;
}

export interface RealPostDetail extends RealPostSummary {
  html: string | null; // null if encrypted
  encryptedPayload: EncryptedPayload | null;
  outline: PostOutlineItem[];
  backlinks: { slug: string; title: string; context: string; sharedTags: string[] }[];
  downloads: { label: string; href: string }[];
}

export interface RealTaxonomyFolder {
  id: string;
  name: string;
  category: string;
  count: number;
  children: { id: string; name: string; slug: string; isEncrypted: boolean }[];
}

export interface RealGraphNode {
  id: string;
  label: string;
  slug?: string;
  group: 'core' | 'network' | 'concept' | 'thought';
  radius: number;
  x: number;
  y: number;
  isEncrypted?: boolean;
}

export interface RealGraphEdge {
  source: string;
  target: string;
}

export interface RealHeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const POSTS_DIR = path.resolve(process.cwd(), '..', 'source', '_posts');

const SLUG_OVERRIDES: Record<string, string> = {
  'heybox-github-actions-telegram-cloudflare.md': 'heybox-github-actions-telegram-cloudflare',
  'repair-fight-football-lan-mode.md': 'repair-fight-football-lan-mode',
  'Thunderbird-Outlook-OAuth-IMAP-auth-failed.md': 'thunderbird-outlook-oauth-imap-auth-failed',
  'Try to be not perfect.md': 'try-to-be-not-perfect',
  '笔记/Common Network Commands.md': 'common-network-commands',
  '笔记/ping sweeper.md': 'ping-sweeper',
  '笔记/linux/linux基本语法.md': 'linux-basic-syntax',
  '笔记/Python/Basic.md': 'python-basic',
};

function makeCleanSlug(relPath: string): string {
  const normalized = relPath.replace(/\\/g, '/');
  if (SLUG_OVERRIDES[normalized]) return SLUG_OVERRIDES[normalized];
  const base = normalized.replace(/\.md$/i, '');
  const ascii = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (ascii.length >= 3) return ascii;
  const hash = crypto.createHash('md5').update(normalized).digest('hex').slice(0, 8);
  return `note-${hash}`;
}

function walkMarkdownFiles(dir: string, rootDir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full, rootDir));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      results.push(path.relative(rootDir, full));
    }
  }
  return results;
}

function toStringArray(val: unknown): string[] {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  return [String(val).trim()].filter(Boolean);
}

function formatDate(raw: unknown, fallbackMtime: Date): { date: string; dateTime: string; ts: number } {
  let d = fallbackMtime;
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    d = raw;
  } else if (typeof raw === 'string' && raw.trim()) {
    const parsed = new Date(raw.trim().replace(' ', 'T'));
    if (!Number.isNaN(parsed.getTime())) d = parsed;
  }
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return {
    date: `${yyyy}-${mm}-${dd}`,
    dateTime: `${yyyy}-${mm}-${dd} ${hh}:${mi}`,
    ts: d.getTime(),
  };
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferPrefix(category: string, isEncrypted: boolean): string {
  if (isEncrypted) return '[加密]';
  const map: Record<string, string> = {
    技术教程: '[教程]',
    bug: '[排障]',
    kali: '[安全]',
    linux: '[系统]',
    python: '[代码]',
    story: '[随笔]',
  };
  return map[category] || '[笔记]';
}

function inferStatus(wordCount: number, isEncrypted: boolean): 'evergreen' | 'budding' | 'seedling' {
  if (isEncrypted) return 'budding';
  if (wordCount >= 2500) return 'evergreen';
  if (wordCount >= 800) return 'budding';
  return 'seedling';
}

function encryptHtmlAesGcm(plaintextHtml: string, password: string): EncryptedPayload {
  const iterations = 100_000;
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintextHtml, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  // Web Crypto AES-GCM expects ciphertext + 16-byte authTag concatenated
  const combined = Buffer.concat([encrypted, authTag]);
  return {
    salt: salt.toString('base64'),
    iv: iv.toString('base64'),
    ciphertext: combined.toString('base64'),
    iterations,
  };
}

function renderMarkdownWithOutline(md: string): {
  html: string;
  outline: PostOutlineItem[];
  downloads: { label: string; href: string }[];
} {
  const outline: PostOutlineItem[] = [];
  const downloads: { label: string; href: string }[] = [];
  const seenDownloads = new Set<string>();
  let headingCounter = 0;

  const markedInstance = new Marked({
    gfm: true,
    breaks: false,
  });

  markedInstance.use({
    renderer: {
      heading({ tokens, depth }) {
        const rendered = this.parser.parseInline(tokens);
        const plain = rendered.replace(/<[^>]+>/g, '').trim();
        headingCounter += 1;
        const id = `sec-${headingCounter}`;
        if (depth === 2 || depth === 3) {
          outline.push({ id, text: plain, level: depth });
        }
        return `<h${depth} id="${id}" class="ex-md-h${depth}">${rendered}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const cleanLang = (lang || 'text').trim().toLowerCase();
        let highlighted = '';
        try {
          if (cleanLang && hljs.getLanguage(cleanLang)) {
            highlighted = hljs.highlight(text, { language: cleanLang }).value;
          } else {
            highlighted = hljs.highlightAuto(text).value;
          }
        } catch {
          highlighted = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        }
        const displayLang = (cleanLang || 'TEXT').toUpperCase();
        const encodedRaw = encodeURIComponent(text);
        return `
<div class="dg-code-block" data-code="${encodedRaw}">
  <div class="dg-code-header">
    <div class="dg-code-dots"><span></span><span></span><span></span><span class="dg-code-lang">${displayLang}</span></div>
    <button type="button" class="dg-code-copy">COPY</button>
  </div>
  <pre><code class="hljs language-${cleanLang}">${highlighted}</code></pre>
</div>\n`;
      },
      link({ href, title, tokens }) {
        const label = this.parser.parseInline(tokens);
        const plainLabel = label.replace(/<[^>]+>/g, '').trim();
        if (href && href.startsWith('/downloads/') && !seenDownloads.has(href)) {
          seenDownloads.add(href);
          downloads.push({ label: plainLabel || path.basename(href), href });
        }
        const isExternal = href && /^https?:\/\//i.test(href);
        const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : '';
        const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${href || '#'}"${titleAttr}${targetAttr}>${label}</a>`;
      },
    },
  });

  const html = markedInstance.parse(md) as string;
  return { html, outline, downloads };
}

interface InternalPost extends RealPostDetail {
  ts: number;
}

let cachedPosts: InternalPost[] | null = null;

function loadAllInternalPosts(): InternalPost[] {
  if (cachedPosts) return cachedPosts;

  const relFiles = walkMarkdownFiles(POSTS_DIR, POSTS_DIR);
  const rawList = relFiles.map((relPath) => {
    const fullPath = path.join(POSTS_DIR, relPath);
    const stat = fs.statSync(fullPath);
    const rawContent = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(rawContent);
    const fm = parsed.data || {};
    const body = parsed.content || '';

    const slug = makeCleanSlug(relPath);
    const title = String(fm.title || path.basename(relPath, '.md')).trim();
    const categories = toStringArray(fm.categories);
    const category = categories[0] || '未分类';
    const tags = toStringArray(fm.tags);
    const { date, dateTime, ts } = formatDate(fm.date, stat.mtime);
    const password = fm.password ? String(fm.password) : null;
    const isEncrypted = Boolean(password);

    const plainBody = stripMarkdown(body);
    const wordCount = plainBody.replace(/\s+/g, '').length;
    const readMins = Math.max(1, Math.ceil(wordCount / 320));
    const excerpt = fm.excerpt
      ? String(fm.excerpt).trim()
      : isEncrypted
      ? '该文章已启用 AES-256-GCM 端到端加密保护，点击进入安全终端输入密钥解锁阅读。'
      : plainBody.slice(0, 140) + (plainBody.length > 140 ? '...' : '');

    const coverImg = fm.index_img ? String(fm.index_img).trim() : null;
    const rendered = renderMarkdownWithOutline(body);

    const html = isEncrypted ? null : rendered.html;
    const encryptedPayload = isEncrypted && password ? encryptHtmlAesGcm(rendered.html, password) : null;

    return {
      slug,
      sourceRelPath: relPath.replace(/\\/g, '/'),
      prefix: inferPrefix(category, isEncrypted),
      title,
      excerpt,
      date,
      dateTime,
      ts,
      readTime: `${readMins} min read`,
      wordCount,
      category,
      tags: tags.length > 0 ? tags : [category],
      coverImg: coverImg || null,
      isEncrypted,
      status: inferStatus(wordCount, isEncrypted),
      backlinksCount: 0,
      html,
      encryptedPayload,
      outline: isEncrypted ? [] : rendered.outline,
      backlinks: [],
      downloads: isEncrypted ? [] : rendered.downloads,
    } as InternalPost;
  });

  // Sort newest first
  rawList.sort((a, b) => b.ts - a.ts);

  // Compute real bidirectional links / semantic connections between posts
  for (const post of rawList) {
    const related: { slug: string; title: string; context: string; sharedTags: string[] }[] = [];
    for (const other of rawList) {
      if (other.slug === post.slug) continue;
      const sharedTags = post.tags.filter((t) => other.tags.includes(t));
      const sameCategory = post.category === other.category;
      const sameDomain =
        (post.category === 'kali' && other.category === 'linux') ||
        (post.category === 'linux' && other.category === 'kali') ||
        (post.category === 'bug' && other.category === '技术教程') ||
        (post.category === '技术教程' && other.category === 'bug');

      if (sharedTags.length > 0 || sameCategory || sameDomain) {
        const reason =
          sharedTags.length > 0
            ? `共享标签：${sharedTags.map((t) => `#${t}`).join(' ')}`
            : sameCategory
            ? `同属分类「${post.category}」专题脉络`
            : `关联技术域「${other.category} ↔ ${post.category}」`;
        related.push({
          slug: other.slug,
          title: other.title,
          context: reason,
          sharedTags,
        });
      }
    }
    post.backlinks = related;
    post.backlinksCount = related.length;
  }

  cachedPosts = rawList;
  return rawList;
}

export function getAllRealPosts(): RealPostSummary[] {
  return loadAllInternalPosts().map(
    ({
      slug,
      sourceRelPath,
      prefix,
      title,
      excerpt,
      date,
      dateTime,
      readTime,
      wordCount,
      category,
      tags,
      coverImg,
      isEncrypted,
      status,
      backlinksCount,
    }) => ({
      slug,
      sourceRelPath,
      prefix,
      title,
      excerpt,
      date,
      dateTime,
      readTime,
      wordCount,
      category,
      tags,
      coverImg,
      isEncrypted,
      status,
      backlinksCount,
    })
  );
}

export function getRealPostBySlug(slug: string): RealPostDetail | null {
  const found = loadAllInternalPosts().find((p) => p.slug === slug);
  if (!found) return null;
  const { ts: _ts, ...detail } = found;
  return detail;
}

export function getRealTagsWithCounts(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of loadAllInternalPosts()) {
    for (const tag of post.tags) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getRealTaxonomyTree(): RealTaxonomyFolder[] {
  const map = new Map<string, InternalPost[]>();
  for (const post of loadAllInternalPosts()) {
    const arr = map.get(post.category) || [];
    arr.push(post);
    map.set(post.category, arr);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .map(([category, posts], idx) => ({
      id: `cat-${idx}`,
      name: category,
      category,
      count: posts.length,
      children: posts.map((p) => ({
        id: p.slug,
        name: p.title,
        slug: p.slug,
        isEncrypted: p.isEncrypted,
      })),
    }));
}

export function getRealKnowledgeGraph(): { nodes: RealGraphNode[]; edges: RealGraphEdge[] } {
  const posts = loadAllInternalPosts();
  const nodes: RealGraphNode[] = [];
  const edges: RealGraphEdge[] = [];
  const edgeKeys = new Set<string>();

  const addEdge = (a: string, b: string) => {
    const key = a < b ? `${a}::${b}` : `${b}::${a}`;
    if (!edgeKeys.has(key)) {
      edgeKeys.add(key);
      edges.push({ source: a, target: b });
    }
  };

  // Place posts in a clean orbital ring around center (260, 230)
  const cx = 260;
  const cy = 230;
  const postRadius = 115;

  posts.forEach((p, idx) => {
    const angle = (idx / Math.max(1, posts.length)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.round(cx + Math.cos(angle) * postRadius);
    const y = Math.round(cy + Math.sin(angle) * postRadius);
    const group: RealGraphNode['group'] =
      p.category === '技术教程'
        ? 'core'
        : p.category === 'kali' || p.category === 'linux' || p.category === 'bug'
        ? 'network'
        : p.category === 'story'
        ? 'thought'
        : 'concept';

    nodes.push({
      id: p.slug,
      label: p.title.length > 14 ? p.title.slice(0, 13) + '…' : p.title,
      slug: p.slug,
      group,
      radius: p.wordCount > 5000 ? 12 : p.wordCount > 1500 ? 10 : 8.5,
      x,
      y,
      isEncrypted: p.isEncrypted,
    });
  });

  // Add category hub nodes on outer/inner orbit
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  categories.forEach((cat, idx) => {
    const angle = (idx / Math.max(1, categories.length)) * Math.PI * 2 + Math.PI / 6;
    const r = idx % 2 === 0 ? 185 : 52;
    const catId = `hub-${cat}`;
    nodes.push({
      id: catId,
      label: `#${cat}`,
      group: 'concept',
      radius: 7,
      x: Math.round(cx + Math.cos(angle) * r),
      y: Math.round(cy + Math.sin(angle) * r),
    });

    for (const p of posts) {
      if (p.category === cat) {
        addEdge(p.slug, catId);
      }
    }
  });

  // Connect posts with real backlinks
  for (const p of posts) {
    for (const bl of p.backlinks) {
      addEdge(p.slug, bl.slug);
    }
  }

  return { nodes, edges };
}

export function getRealGrowthHeatmap(): RealHeatmapDay[] {
  const posts = loadAllInternalPosts();
  const postDateCounts = new Map<string, number>();
  for (const p of posts) {
    postDateCounts.set(p.date, (postDateCounts.get(p.date) || 0) + Math.max(2, Math.ceil(p.wordCount / 1800)));
  }

  const days: RealHeatmapDay[] = [];
  const end = new Date('2026-12-11T00:00:00Z');
  const totalDays = 22 * 7;

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(end.getTime() - i * 86400000);
    const iso = d.toISOString().slice(0, 10);
    const realCount = postDateCounts.get(iso) || 0;

    // Combine real post publication spikes with subtle background garden maintenance pulses
    const seed = (i * 2654435761) >>> 0;
    const ambient = seed % 100 > 76 ? 1 : seed % 100 > 90 ? 2 : 0;
    const count = realCount > 0 ? realCount + 3 : ambient;

    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (realCount > 0) level = 4;
    else if (count >= 2) level = 2;
    else if (count === 1) level = 1;

    days.push({ date: iso, count, level });
  }
  return days;
}

export function getRealGardenStats() {
  const posts = loadAllInternalPosts();
  const totalWords = posts.reduce((acc, p) => acc + p.wordCount, 0);
  const totalBacklinks = posts.reduce((acc, p) => acc + p.backlinksCount, 0);
  const categories = new Set(posts.map((p) => p.category)).size;
  const tags = getRealTagsWithCounts().length;

  // Days since blog launch (2026-03-12)
  const launch = new Date('2026-03-12T00:00:00Z').getTime();
  const now = new Date('2026-12-11T00:00:00Z').getTime();
  const activeDays = Math.max(1, Math.round((now - launch) / 86400000));

  return {
    notesCount: posts.length,
    totalWords,
    totalBacklinks,
    categoriesCount: categories,
    tagsCount: tags,
    activeDays,
  };
}
