// Coming-soon mode (requirement 2.14). When the `comingSoon` flag is on, the site was built under /preview/;
// this moves it into dist/preview/ and puts the holding page at the root, also as the 404 page, so every other
// address on the domain shows it too. Turning the flag off publishes the full site at the root again.
import { readFileSync, renameSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
const { comingSoon } = JSON.parse(readFileSync('content/shared/site.json', 'utf8')).flags;
if (comingSoon) {
  renameSync('dist', 'dist-full');
  mkdirSync('dist');
  renameSync('dist-full', 'dist/preview');
  copyFileSync('dist/preview/index.html', 'dist/index.html');
  copyFileSync('dist/preview/index.html', 'dist/404.html');
  writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
  console.log('coming soon: holding page at /, full site at /preview/');
}
