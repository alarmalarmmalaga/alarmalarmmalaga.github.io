// Renders every page to static HTML with the real React components
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { createClient } from '@supabase/supabase-js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(root, 'dist');
const app = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { BASE_URL, LANGS, HTML_LANG, pathFor, parseRoute, slugify, render, getMeta, musicGroupSchema, albumSchema, fetchSiteData } = app;

const escapeHtml = (value = '') =>
  String(value).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[c]));
const jsonForScript = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

async function loadData() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (url && key) return fetchSiteData(createClient(url, key));
  // Never publish an empty site from CI
  if (process.env.CI) throw new Error('Supabase environment variables are missing');
  console.warn('No Supabase variables: prerendering without content.');
  return { strings: {}, albums: [], gridItems: [], pressKit: [], latestNoise: null };
}

const alternates = (page, slug, tag) =>
  [...LANGS.map((l) => [HTML_LANG[l], l]), ['x-default', 'en']]
    .map(([code, l]) => `    <${tag} rel="alternate" hreflang="${code}" href="${BASE_URL}${pathFor(page, l, slug)}" />`)
    .join('\n');

function buildPage(template, data, route) {
  const urlPath = pathFor(route.page, route.lang, route.slug);
  const url = `${BASE_URL}${urlPath}`;
  const meta = getMeta(route, data);
  const [title, description, image] = [meta.title, meta.description, meta.image].map(escapeHtml);
  const schema = meta.album ? albumSchema(meta.album, route.lang, route.slug) : musicGroupSchema(data, route.lang);

  const head = `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
${alternates(route.page, route.slug, 'link')}
    <meta property="og:type" content="${meta.album ? 'music.album' : 'website'}" />
    <meta property="og:site_name" content="Alarm! Alarm!" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${jsonForScript(schema)}</script>
    <script>window.__SITE_DATA__ = ${jsonForScript(data)};</script>`;

  // Function replacements so "$" in content is never interpreted
  return template
    .replace('<html lang="en">', () => `<html lang="${HTML_LANG[route.lang]}">`)
    .replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(urlPath, data)}</div>`);
}

function buildSitemap(pages) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.map((r) => `  <url>
    <loc>${BASE_URL}${pathFor(r.page, r.lang, r.slug)}</loc>
    <lastmod>${today}</lastmod>
${alternates(r.page, r.slug, 'xhtml:link')}
  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

function buildLlmsTxt(data) {
  const { EMAIL, SHOWS, PRESS, PROFILES, MEMBERS, DOSSIER_URL } = app;
  return `# Alarm! Alarm!

> Melodic punk rock trio from Málaga (Andalucía, Spain), formed in 2019. Grupo de punk rock de Málaga, Andalucía, disponible para festivales, salas y como teloneros.

## Booking / Contratación
- Email: ${EMAIL}
- Página de contratación (ES): ${BASE_URL}${pathFor('booking', 'es')}
- Booking page (EN): ${BASE_URL}${pathFor('booking', 'en')}
- EPK: ${BASE_URL}${pathFor('epk', 'en')}
- Dossier (stage plot, input list, bio): ${DOSSIER_URL}

## Members
${MEMBERS.map((m) => `- ${m.name}: ${m.roles.join(', ')}`).join('\n')}

## Discography
${data.albums.map((a) => `- [${a.title}](${BASE_URL}${pathFor('album', 'en', slugify(a.title))}) (${a.release_type || 'Release'}, ${a.release_date?.slice(0, 4) || ''})`).join('\n')}

## Shows and festivals
${SHOWS.map((s) => `- ${s.date}: ${s.name}${s.with ? ` (with ${s.with})` : ''}, ${[s.venue, s.city].filter(Boolean).join(', ')}`).join('\n')}

## Press
${PRESS.map((p) => `- ${p.outlet} (${p.date}): ${p.url}`).join('\n')}

## Official profiles
${PROFILES.map((url) => `- ${url}`).join('\n')}
`;
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
if (!template.includes('<div id="root"></div>')) throw new Error('Template placeholder not found');
const data = await loadData();

const pages = LANGS.flatMap((lang) => [
  { page: 'home', lang },
  { page: 'booking', lang },
  { page: 'epk', lang },
  ...data.albums.map((a) => ({ page: 'album', lang, slug: slugify(a.title) })),
]);

for (const route of pages) {
  const urlPath = pathFor(route.page, route.lang, route.slug);
  if (parseRoute(urlPath).page !== route.page) throw new Error(`Route mismatch: ${urlPath}`);
  const dir = path.join(DIST, urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildPage(template, data, route));
}

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), buildSitemap(pages));
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'llms.txt'), buildLlmsTxt(data));
console.log(`Prerendered ${pages.length} pages.`);
process.exit(0);
