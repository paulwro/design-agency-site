/**
 * After `vite build`: write dist/<route>/index.html for every page, with that
 * page's own <title>, description, canonical, Open Graph / Twitter tags,
 * page-level structured data and its full text already in the HTML. Crawlers and
 * agents that never run JavaScript then read the whole page, closed answers
 * included. The React app takes over in the browser exactly as before.
 *
 * The text is the real page: the app rendered once per route in its reduced-motion
 * form, which is plain finished markup (dist-server/, from src/entry-server.jsx).
 * Nothing here is a second copy to keep up to date.
 */
import { register } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// seo-data.js pulls in page data files that import images; Node can't read
// those, so stub every non-JS import with an empty string.
register(
  'data:text/javascript,' +
    encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  try { return await next(spec, ctx); } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND' && /^\\./.test(spec)) return next(spec + '.js', ctx);
    throw e;
  }
}
export async function load(url, ctx, next) {
  if (/\\.(svg|png|jpe?g|webp|gif|avif|mp4|webm|css)(\\?.*)?$/.test(url)) {
    return { format: 'module', shortCircuit: true, source: 'export default ""' };
  }
  return next(url, ctx);
}`),
  import.meta.url,
);

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { ROUTE_SEO, SITE } = await import(pathToFileURL(join(root, 'src/seo/seo-data.js')).href);

const template = readFileSync(join(root, 'dist/index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const PAGES = ['home', 'work', 'studio', 'engagements', 'contact'];

// The few browser things the app asks for while rendering: its address, and
// "reduced motion, please", which is what makes every component render finished.
const at = { pathname: '/', search: '', hash: '' };
globalThis.window = {
  location: at,
  history: { replaceState() {}, pushState() {} },
  matchMedia: (q) => ({ matches: q.includes('reduced-motion'), addEventListener() {}, addListener() {} }),
  addEventListener() {},
};
globalThis.document = { documentElement: {} };
globalThis.getComputedStyle = () => ({ getPropertyValue: () => '0' });
process.env.NODE_ENV = 'production';
const { render } = await import(pathToFileURL(join(root, 'dist-server/entry-server.js')).href);

/** A page's markup without what only matters on screen (inline styles, logo masks). */
function pageHtml(path) {
  at.pathname = path;
  return render()
    .replace(/ style="[^"]*"/g, '')
    // Paul's rule (2026-10-14): this client is named on screen, never in the page's
    // code. Same wording as its logo's alt text.
    .replace(/\bWEX\b/g, 'Global commerce platform');
}

function setTag(html, re, tag) {
  if (!re.test(html)) throw new Error(`template is missing ${re}`);
  return html.replace(re, tag);
}

let count = 0;
for (const key of PAGES) {
  const seo = ROUTE_SEO[key];
  const url = `${SITE.url}${seo.path === '/' ? '/' : seo.path}`;
  const ogTitle = seo.ogTitle ? `${seo.ogTitle} / ${SITE.name}` : seo.title;
  let html = template;
  html = setTag(html, /<title>.*?<\/title>/s, `<title>${esc(seo.title)}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(ogTitle)}" />`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(ogTitle)}" />`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(seo.description)}" />`);

  const graph = seo.graph();
  if (graph.length) {
    const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    html = html.replace('</head>', `<script type="application/ld+json" data-seo="page">${ld}</script>\n  </head>`);
  }
  // A function, not a string: "$55M" would otherwise be read as a pattern.
  html = setTag(html, /<div id="root"><\/div>/, () => `<div id="root"><div id="prerendered">${pageHtml(seo.path)}</div></div>`);
  const out = join(root, 'dist', seo.path === '/' ? 'index.html' : `${seo.path.slice(1)}/index.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  count++;
}
rmSync(join(root, 'dist-server'), { recursive: true, force: true });
console.log(`prerender: wrote ${count} pages`);
