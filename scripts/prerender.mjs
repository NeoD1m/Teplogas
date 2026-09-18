import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render } from '../.prerender/prerender.js';
const pages = JSON.parse(await readFile('content/pages.json', 'utf8'));
const template = await readFile('dist/index.html', 'utf8');
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const origin = new URL(process.env.SITE_ORIGIN || 'https://www.teplogas1.ru').origin;
pages['/404'] = {
  path: '/404',
  title: 'Страница не найдена',
  html: '',
  text: '',
  group: '',
  children: [],
};
for (const [path, page] of Object.entries(pages)) {
  const output =
    path === '/'
      ? 'index.html'
      : path === '/404'
        ? '404.html'
        : path.replace(/^\//, '') + (path.endsWith('/') ? 'index.html' : '');
  const title =
    path === '/'
      ? 'ТеплоГазАвтоматика — автоматика и запчасти для котлов и горелок'
      : page.title + ' | ТеплоГазАвтоматика';
  const description = (
    page.text ||
    'Автоматика и запчасти для котлов, горелок и тепловых пунктов. ТеплоГазАвтоматика. Подбор, поставка, монтаж и ремонт.'
  ).slice(0, 180);
  const boot = { ...page, text: '' };
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escape(description)}"/>`,
    );
  html = html
    .replace(
      '</head>',
      `<link rel="canonical" href="${escape(origin + path)}"/>${['/404', '/403.php'].includes(path) ? '<meta name="robots" content="noindex"/>' : ''}</head>`,
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root">${render(page)}</div><script>window.__PAGE__=${JSON.stringify(boot).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029')}</script>`,
    );
  await mkdir(dirname(join('dist', output)), { recursive: true });
  await writeFile(join('dist', output), html);
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.keys(pages)
      .filter((p) => !['/404', '/403.php'].includes(p))
      .map((p) => `<url><loc>${escape(origin + p)}</loc></url>`)
      .join('') +
    '</urlset>',
);
await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
await rm('dist/content.json', { force: true });
console.log(`Prerendered ${Object.keys(pages).length} React pages.`);
