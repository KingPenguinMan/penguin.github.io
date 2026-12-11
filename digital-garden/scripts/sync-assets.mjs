import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, '..');
const hexoSource = path.resolve(appRoot, '..', 'source');
const postsDir = path.join(hexoSource, '_posts');
const publicDir = path.resolve(appRoot, 'public');

const SITE_URL = 'https://128374.xyz';
const SLUG_OVERRIDES = {
  'heybox-github-actions-telegram-cloudflare.md': 'heybox-github-actions-telegram-cloudflare',
  'repair-fight-football-lan-mode.md': 'repair-fight-football-lan-mode',
  'Thunderbird-Outlook-OAuth-IMAP-auth-failed.md': 'thunderbird-outlook-oauth-imap-auth-failed',
  'Try to be not perfect.md': 'try-to-be-not-perfect',
  '笔记/Common Network Commands.md': 'common-network-commands',
  '笔记/ping sweeper.md': 'ping-sweeper',
  '笔记/linux/linux基本语法.md': 'linux-basic-syntax',
  '笔记/Python/Basic.md': 'python-basic',
};

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

function copyFileIfExists(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function walkMd(dir, root) {
  if (!fs.existsSync(dir)) return [];
  const list = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) list.push(...walkMd(full, root));
    else if (entry.name.toLowerCase().endsWith('.md')) list.push(path.relative(root, full));
  }
  return list;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

fs.mkdirSync(publicDir, { recursive: true });

// 1. Sync static images, downloads, CNAME, robots.txt, and .nojekyll
copyDir(path.join(hexoSource, 'images'), path.join(publicDir, 'images'));
copyDir(path.join(hexoSource, 'downloads'), path.join(publicDir, 'downloads'));
copyFileIfExists(path.join(hexoSource, 'CNAME'), path.join(publicDir, 'CNAME'));
copyFileIfExists(path.join(hexoSource, 'robots.txt'), path.join(publicDir, 'robots.txt'));
fs.writeFileSync(path.join(publicDir, '.nojekyll'), '\n', 'utf8');

// 2. Generate real sitemap.xml & atom.xml from source/_posts
const mdFiles = walkMd(postsDir, postsDir);
const entries = mdFiles.map((rel) => {
  const norm = rel.replace(/\\/g, '/');
  const full = path.join(postsDir, rel);
  const raw = fs.readFileSync(full, 'utf8');
  const parsed = matter(raw);
  const slug =
    SLUG_OVERRIDES[norm] ||
    norm
      .replace(/\.md$/i, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  const d = parsed.data?.date ? new Date(String(parsed.data.date).replace(' ', 'T')) : fs.statSync(full).mtime;
  const iso = Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
  return {
    slug,
    title: String(parsed.data?.title || slug),
    excerpt: String(parsed.data?.excerpt || ''),
    iso,
    url: `${SITE_URL}/notes/${slug}/`,
  };
});
entries.sort((a, b) => b.iso.localeCompare(a.iso));

const staticUrls = ['/', '/notes/', '/archive/', '/about/'].map((p) => `${SITE_URL}${p}`);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`).join('\n')}
${entries.map((e) => `  <url><loc>${escapeXml(e.url)}</loc><lastmod>${e.iso.slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

const atomXml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>PenguinMan // DIGITAL GARDEN</title>
  <subtitle>Try to be not perfect</subtitle>
  <link href="${SITE_URL}/atom.xml" rel="self"/>
  <link href="${SITE_URL}/"/>
  <updated>${entries[0]?.iso || new Date().toISOString()}</updated>
  <id>${SITE_URL}/</id>
  <author><name>KingPenguinMan</name></author>
${entries
  .map(
    (e) => `  <entry>
    <title>${escapeXml(e.title)}</title>
    <link href="${escapeXml(e.url)}"/>
    <id>${escapeXml(e.url)}</id>
    <updated>${e.iso}</updated>
    <summary>${escapeXml(e.excerpt)}</summary>
  </entry>`
  )
  .join('\n')}
</feed>
`;
fs.writeFileSync(path.join(publicDir, 'atom.xml'), atomXml, 'utf8');

console.log(`[sync-assets] Synced assets & generated sitemap.xml + atom.xml (${entries.length} real posts)`);
