# Deploying the site

## Where it lives

- Live at **https://grantrogerswellness.com/** (English at `/en/`, Spanish at `/es/`, prototypes at `/design/`), hosted free on GitHub Pages. The old address, granterogers.github.io/wellness_coaching/, forwards to it.
- Every change pushed to the `main` branch is checked and published automatically by GitHub Actions (`.github/workflows/pages.yml`). It takes 2–3 minutes. You can watch it under the repo's **Actions** tab. Then the cross-browser check (`.github/workflows/browsers.yml`) tests the live site in Chrome, Firefox and Safari.
- If a publish fails at the "Deploy to GitHub Pages" step with a GitHub error, open the run and press **Re-run all jobs** (not "Re-run failed jobs", which trips over the earlier upload).
- Each publish runs `npm run check` first: type checks, content rules (approved copy, valid settings), every internal link, and every placeholder listed in `PLACEHOLDERS.md`. A failure stops the publish, and the previous version stays live.
- While the `comingSoon` flag in `content/shared/site.json` is `true`, every address shows only the "Coming soon" page, and the full site is at the unlisted **https://grantrogerswellness.com/preview/en/** (`scripts/coming-soon.mjs`). Set it to `false` to publish the full site.
- While the `indexing` flag in `content/shared/site.json` is `false`, every page tells search engines not to index it, and robots.txt blocks them.

## How the domain is set up (done 7 Dec 2026)

- **GoDaddy DNS** (godaddy.com → My Products → DNS): four `A` records named `@` with the values `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` named `www` with the value `granterogers.github.io`. No forwarding. The nameservers are GoDaddy's.
- **GitHub** (repo Settings → Pages): Source is GitHub Actions; Custom domain is `grantrogerswellness.com`; **Enforce HTTPS** is ticked (9 Dec 2026), so http:// forwards to https://.
- **The code:** in `astro.config.mjs`, `site` is `https://grantrogerswellness.com`, and `base` is `/preview` while `comingSoon` is on, `/` after launch. Every link, the sitemap and the share images are built from these two settings.
- Keep the domain renewing at GoDaddy. If it lapses, the site goes offline.

GitHub Pages serves `404.html` for any missing address, so the designed "page not found" page works.
