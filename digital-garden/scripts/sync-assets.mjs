import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, '..');
const hexoSource = path.resolve(appRoot, '..', 'source');
const publicDir = path.resolve(appRoot, 'public');

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function copyFileIfExists(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

fs.mkdirSync(publicDir, { recursive: true });

// Sync static post images & downloadable attachments from Hexo source/
copyDir(path.join(hexoSource, 'images'), path.join(publicDir, 'images'));
copyDir(path.join(hexoSource, 'downloads'), path.join(publicDir, 'downloads'));

// Sync CNAME, robots.txt, and .nojekyll for GitHub Pages
copyFileIfExists(path.join(hexoSource, 'CNAME'), path.join(publicDir, 'CNAME'));
copyFileIfExists(path.join(hexoSource, 'robots.txt'), path.join(publicDir, 'robots.txt'));
fs.writeFileSync(path.join(publicDir, '.nojekyll'), '\n', 'utf8');

console.log('[sync-assets] Synced images, downloads, CNAME, robots.txt, and .nojekyll into public/');
