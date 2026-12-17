// Favicons and app icons from Grant's logo (assets/brand/logo-currentcolor.svg; Grant, 17 Dec 2026; requirement 7.2).
// Run: node scripts/favicons.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
mkdirSync('public/brand', { recursive: true });
const ink = '#3F5F4A', bg = '#ECEDE4';
const logo = readFileSync('assets/brand/logo-currentcolor.svg', 'utf8').replaceAll('currentColor', ink);
// The logo on a light tile with rounded corners, so it reads on light and dark browser tabs alike.
async function tile(size, padPct, radiusPct) {
  const pad = Math.round(size * padPct), inner = size - 2 * pad;
  const mark = await sharp(Buffer.from(logo), { density: 600 }).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const r = Math.round(size * radiusPct);
  const base = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="${bg}"/></svg>`);
  return sharp(base).composite([{ input: mark, left: pad, top: pad }]).png();
}
for (const [n, s, pad, rad] of [['favicon-16.png', 16, 0, .15], ['favicon-32.png', 32, .02, .15], ['favicon-48.png', 48, .04, .15],
  ['icon-180.png', 180, .1, 0], ['icon-192.png', 192, .1, .2], ['icon-512.png', 512, .1, .2]]) await (await tile(s, pad, rad)).toFile(`public/brand/${n}`);
rmSync('public/brand/icon.svg', { force: true }); // the old simplified mark is no longer the favicon
writeFileSync('public/manifest.webmanifest', JSON.stringify({
  name: 'Grant Rogers Wellness', short_name: 'Grant Rogers', start_url: '/en/', display: 'browser',
  background_color: bg, theme_color: ink,
  icons: [{ src: 'brand/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 1));
console.log('favicons written to public/brand/');
