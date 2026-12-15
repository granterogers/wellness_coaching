// Cross-browser check (requirement 15.5): the live site in Chromium, Firefox and WebKit (Safari's engine), on desktop
// and at phone size, run on GitHub's machines (.github/workflows/browsers.yml). For each page: it loads, no script
// errors, no sideways scroll, and a full-page screenshot. On the home and Book pages it also tries the controls.
// Usage: node scripts/browsers.mjs [chromium,firefox,webkit]   (SITE_URL overrides the address)
import { chromium, firefox, webkit, devices } from 'playwright';
import { mkdirSync, readFileSync, appendFileSync } from 'node:fs';

const BASE = (process.env.SITE_URL || 'https://grantrogerswellness.com').replace(/\/$/, '');
const { comingSoon } = JSON.parse(readFileSync('content/shared/site.json', 'utf8')).flags;
const pre = comingSoon ? '/preview' : '';
const pages = ['en/', 'es/', 'en/programme/', 'es/programme/', 'en/about/', 'es/about/', 'en/book/', 'es/book/', 'en/privacy/', 'en/terms/', 'en/no-such-page/'];
const only = (process.argv[2] || 'chromium,firefox,webkit').split(',');
const desktop = { viewport: { width: 1440, height: 900 } };
const setups = [
  ['Chrome, desktop', 'chromium', chromium, desktop],
  ['Firefox, desktop', 'firefox', firefox, desktop],
  ['Firefox, phone size', 'firefox', firefox, { viewport: { width: 390, height: 844 } }],
  ['Safari (WebKit), desktop', 'webkit', webkit, desktop],
  ['Safari (WebKit), iPhone', 'webkit', webkit, devices['iPhone 13']],
].filter(([, k]) => only.includes(k));

const rows = [], problems = [];
const ok = (setup, page, what, pass, note = '') => {
  rows.push(`| ${setup} | ${page} | ${what} | ${pass ? 'ok' : '**FAIL**'} | ${note} |`);
  if (!pass) problems.push(`${setup} · ${page} · ${what}${note ? ': ' + note : ''}`);
};

for (const [name, , type, opts] of setups) {
  const browser = await type.launch();
  const dir = `browser-report/${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ ...opts });
  await ctx.route(/umami/, (r) => r.abort()); // tests mustn't count as visitors
  for (const path of ['', ...pages]) {
    const label = path ? `/${path}` : '/ (coming soon)';
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/umami|Failed to load resource/.test(m.text())) errors.push(m.text()); });
    try {
      const res = await page.goto(`${BASE}${path ? pre + '/' + path : '/'}?t=${Date.now()}`, { waitUntil: 'load', timeout: 45000 });
      const status = res?.status() ?? 0;
      ok(name, label, 'loads', path.includes('no-such') ? status === 404 : status === 200, String(status));
      // Scroll through so every entrance plays, then back to the top
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await page.waitForTimeout(800);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      ok(name, label, 'no sideways scroll', sw <= 1, sw > 1 ? `${sw}px too wide` : '');
      await page.screenshot({ path: `${dir}/${(path || 'coming-soon').replace(/\//g, '-').replace(/-$/, '') || 'root'}.png`, fullPage: true });

      if (path === 'en/') {
        const fig = page.locator('.pacer').first();
        await page.locator('[data-pacer-start]').first().click();
        await page.waitForTimeout(700);
        ok(name, label, 'breathing widget starts', await fig.evaluate((f) => f.classList.contains('guided')));
        await page.locator('.pacer [data-listen]').first().click();
        await page.waitForTimeout(300);
        ok(name, label, 'Listen / Stop', !(await fig.evaluate((f) => f.classList.contains('guided'))));
        const scan = page.locator('[data-scan-start]').first();
        if (await scan.count()) {
          await scan.scrollIntoViewIfNeeded(); await scan.click(); await page.waitForTimeout(700);
          ok(name, label, 'body scan starts', await page.evaluate(() => !!document.querySelector('.scan.guided')));
        }
        const pause = page.locator('.pacer [data-pause]').first();
        await pause.scrollIntoViewIfNeeded(); await pause.click(); await page.waitForTimeout(200);
        ok(name, label, 'Pause the breathing circle', (await pause.getAttribute('aria-pressed')) === 'true');
        await pause.click();
        // Below 1024px the nav is behind the Menu button; below 768px the light/dark switch is inside it (5.14)
        const menuBtn = page.locator('[data-menu-btn]');
        if (await menuBtn.isVisible()) {
          await page.evaluate(() => scrollTo(0, 0));
          await menuBtn.click(); await page.waitForTimeout(300);
          ok(name, label, 'menu opens', await page.locator('#site-menu a').first().isVisible());
          await page.keyboard.press('Escape'); await page.waitForTimeout(200);
          ok(name, label, 'menu closes with Esc', !(await page.locator('#site-menu a').first().isVisible()));
        }
        const before = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        let theme = page.locator('.header-row > .theme-btn');
        if (!(await theme.isVisible()) && await menuBtn.isVisible()) { await menuBtn.click(); await page.waitForTimeout(300); theme = page.locator('.menu-theme'); }
        if (await theme.isVisible()) {
          await theme.click(); await page.waitForTimeout(400);
          ok(name, label, 'light/dark switch', before !== await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
          if (await page.locator('#site-menu').isVisible()) { await page.keyboard.press('Escape'); await page.waitForTimeout(200); }
        }
        const q = page.locator('#faq summary').first();
        await q.scrollIntoViewIfNeeded(); await q.click(); await page.waitForTimeout(400);
        ok(name, label, 'FAQ opens', await page.evaluate(() => !!document.querySelector('#faq details[open]')));
        await page.locator('.flags a[lang="es"], .flags a[hreflang="es"]').first().click();
        await page.waitForURL(/\/es\//, { timeout: 15000 }).catch(() => {});
        ok(name, label, 'switch to Spanish', page.url().includes('/es/'), page.url().replace(BASE, ''));
      }
      if (path === 'en/book/' && await page.locator('[data-contact-form]').count()) {
        await page.locator('[data-contact-form] button[type=submit]').click();
        await page.waitForTimeout(400);
        ok(name, label, 'form asks for missing fields', !!(await page.locator('[data-form-status]').textContent())?.trim());
      }
      ok(name, label, 'no script errors', errors.length === 0, errors.slice(0, 2).join(' / ').replace(/\|/g, '/').slice(0, 160));
    } catch (e) {
      ok(name, label, 'test ran', false, String(e.message).split('\n')[0].slice(0, 160));
    }
    await page.close();
  }
  await browser.close();
}

const report = `## Cross-browser check of ${BASE}\n\n${problems.length ? `**${problems.length} problem(s):**\n\n${problems.map((p) => `- ${p}`).join('\n')}` : '**All checks passed.**'}\n\n| Browser | Page | Check | Result | Note |\n|---|---|---|---|---|\n${rows.join('\n')}\n\nScreenshots: the "browser-report" artifact of this run.\n`;
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
process.exit(problems.length ? 1 : 0);
