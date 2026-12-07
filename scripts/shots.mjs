// Screenshots at 390px and 1440px, light and dark (requirement 1.7). Usage: npm run shots -- <phase>
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
const phase = process.argv[2] || 'latest';
const pages = (process.argv[3] || 'en/,es/').split(',');
const out = `review/phase-${phase}`;
mkdirSync(out, { recursive: true });
// Serves dist as GitHub Pages does (folder index.html, 404.html for anything missing); in coming-soon mode the full site is under preview/
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.json': 'application/json', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const server = createServer((req, res) => {
  let p = join('dist', decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  const ok = existsSync(p);
  res.writeHead(ok ? 200 : 404, { 'content-type': (ok ? types[extname(p)] : 'text/html') || 'application/octet-stream' });
  res.end(readFileSync(ok ? p : 'dist/404.html'));
}).listen(4329);
const { comingSoon } = JSON.parse(readFileSync('content/shared/site.json', 'utf8')).flags;
const prefix = comingSoon ? 'preview/' : '';
const browser = await chromium.launch();
try {
  for (const path of pages) for (const scheme of ['light', 'dark']) for (const w of [390, 1440]) {
    // Reduced motion so full-page captures show every section in its final state (entrances wait for scrolling)
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 500 ? 844 : 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(`http://localhost:4329/${path === 'root' ? '' : prefix + path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    const name = `${out}/${path.replace(/\//g, '') || 'root'}-${w}-${scheme}`;
    await page.screenshot({ path: `${name}.png`, fullPage: true });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) console.warn(`horizontal scroll on ${path} at ${w}px (${sw}px)`);
    await ctx.close();
  }
} finally { await browser.close(); server.close(); }
console.log(`screenshots in ${out}/`);
