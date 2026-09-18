import { cp, mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Apache serves HTML, while visitors retain the original .php catalogue URLs.
const target = 'dist-masterhost';
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp('dist', target, { recursive: true });
const pages = JSON.parse(await readFile('content/pages.json', 'utf8'));
for (const path of Object.keys(pages)) {
  if (path === '/') continue;
  const file = join(target, path.replace(/^\//, ''));
  await rename(file, file + '.html');
}
await rm(join(target, '.vite'), { recursive: true, force: true });
// Windows combines directories whose names differ only by case. Preserve the
// original public URLs when this package is transferred to case-sensitive Linux.
const actualPaths = new Map();
async function inspect(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    if (entry.isDirectory()) await inspect(join(directory, entry.name), relative + '/');
    else if (relative.endsWith('.html')) actualPaths.set(relative.toLowerCase(), relative);
  }
}
await inspect(target);
const aliases = [];
for (const path of Object.keys(pages)) {
  if (path === '/') continue;
  const expected = path.slice(1) + '.html';
  const actual = actualPaths.get(expected.toLowerCase());
  if (!actual) throw new Error(`Missing packaged route: ${path}`);
  if (actual !== expected) {
    const pattern = path.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    aliases.push(`RewriteRule ^${pattern}$ ${actual} [L]`);
  }
}
const rules = (await readFile('deploy/masterhost.htaccess', 'utf8'))
  .replace('# BUILD_ROUTE_ALIASES', aliases.join('\n'));
await writeFile(join(target, '.htaccess'), rules);
await writeFile(join(target, 'deployment.json'), JSON.stringify({
  application: 'TeploGasAvtomatika',
  builtAt: new Date().toISOString(),
  pages: Object.keys(pages).length,
  routeAliases: aliases.length,
  origin: process.env.SITE_ORIGIN || 'https://www.teplogas1.ru',
}) + '\n');
console.log(`Masterhost package: ${target}, ${Object.keys(pages).length} pages, no PHP runtime.`);
