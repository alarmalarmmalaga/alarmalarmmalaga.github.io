import { COPY } from './copy';

// Supabase in the requested language, then local copy, then English
export const translate = (strings, key, lang) =>
  strings?.[key]?.[lang] || COPY[key]?.[lang] || strings?.[key]?.en || COPY[key]?.en || key;
