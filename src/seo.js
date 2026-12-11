// Titles, descriptions and structured data for every prerendered page
import { BASE_URL, pathFor, slugify } from './routes';
import { translate } from './data/translate';
import { EMAIL, HEADER_IMAGE, MEMBERS, PRESS, PROFILES } from './data/site';

export const getMeta = (route, data) => {
  const t = (key) => translate(data.strings, key, route.lang);
  if (route.page === 'album') {
    const album = data.albums.find((a) => slugify(a.title) === route.slug);
    const year = album.release_date ? ` (${album.release_date.slice(0, 4)})` : '';
    return {
      title: `${album.title}${year} | Alarm! Alarm!, punk rock Málaga`,
      description: `${album.title}: ${album.songs.map((s) => s.title).join(', ')}. Alarm! Alarm!, punk rock, Málaga.`,
      image: album.cover_url || HEADER_IMAGE,
      album,
    };
  }
  return { title: t(`seo_${route.page}_title`), description: t(`seo_${route.page}_desc`), image: HEADER_IMAGE };
};

export const musicGroupSchema = (data, lang) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  '@id': `${BASE_URL}/#band`,
  name: 'Alarm Alarm',
  alternateName: ['Alarm! Alarm!', 'Alarm! Alarm! Punk Málaga'],
  url: `${BASE_URL}/`,
  logo: `${BASE_URL}/AlarmAlarm_icon.png`,
  image: HEADER_IMAGE,
  email: EMAIL,
  genre: ['Punk Rock', '90s Punk', 'Melodic Punk'],
  description: translate(data.strings, 'bio_content', lang),
  foundingDate: '2019',
  foundingLocation: {
    '@type': 'Place',
    name: 'Málaga',
    address: { '@type': 'PostalAddress', addressLocality: 'Málaga', addressRegion: 'Andalucía', addressCountry: 'ES' },
  },
  sameAs: PROFILES,
  member: MEMBERS.map((m) => ({
    '@type': 'OrganizationRole',
    member: { '@type': 'Person', name: m.name, sameAs: m.url },
    roleName: m.roles,
  })),
  subjectOf: PRESS.map((p) => ({
    '@type': 'NewsArticle', url: p.url, datePublished: p.date, publisher: { '@type': 'Organization', name: p.outlet },
  })),
});

export const albumSchema = (album, lang, slug) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicAlbum',
  name: album.title,
  url: `${BASE_URL}${pathFor('album', lang, slug)}`,
  image: album.cover_url,
  datePublished: album.release_date,
  genre: 'Punk Rock',
  byArtist: { '@type': 'MusicGroup', '@id': `${BASE_URL}/#band`, name: 'Alarm! Alarm!' },
  numTracks: album.songs.length,
  track: album.songs.map((song, i) => ({ '@type': 'MusicRecording', name: song.title, position: song.track_number || i + 1 })),
});
