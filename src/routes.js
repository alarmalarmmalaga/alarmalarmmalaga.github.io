// Single source of truth for URLs (used by the app and by the prerender)
export const BASE_URL = 'https://alarmalarmpunk.com';
export const LANGS = ['en', 'es', 'de', 'jp'];
export const HTML_LANG = { en: 'en', es: 'es', de: 'de', jp: 'ja' };

export const slugify = (text) =>
  text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

export const bookingSlug = (lang) => (lang === 'es' ? 'contratacion' : 'booking');

export const pathFor = (page, lang, slug) => {
  const prefix = lang === 'en' ? '/' : `/${lang}/`;
  if (page === 'epk') return `${prefix}epk/`;
  if (page === 'booking') return `${prefix}${bookingSlug(lang)}/`;
  if (page === 'album') return `${prefix}albums/${slug}/`;
  return prefix;
};

export const parseRoute = (pathname = '/') => {
  const parts = pathname.split('/').filter((p) => p && p !== 'index.html');
  const lang = LANGS.includes(parts[0]) && parts[0] !== 'en' ? parts.shift() : 'en';
  if (parts[0] === 'epk') return { page: 'epk', lang };
  if (parts[0] === 'booking' || parts[0] === 'contratacion') return { page: 'booking', lang };
  if (parts[0] === 'albums' && parts[1]) return { page: 'album', lang, slug: parts[1] };
  return { page: 'home', lang };
};
