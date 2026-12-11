export const EMAIL = 'alarmalarmmalaga@gmail.com';
export const DOSSIER_URL = 'https://sacimvemsixvqghmhxtd.supabase.co/storage/v1/object/public/press_kit/alarmdossier.pdf';
export const HEADER_IMAGE = 'https://sacimvemsixvqghmhxtd.supabase.co/storage/v1/object/public/band_assets/header.jpg';
export const VIDEO_IDS = ['sNInMwOkwdw', 'HSVprxESFAs'];

export const PROFILES = [
  'https://open.spotify.com/artist/6Q3jUbGq2b2MeN2lMBYDxz',
  'https://alarmalarm.bandcamp.com/',
  'https://music.apple.com/us/artist/alarm-alarm/1494187277',
  'https://www.youtube.com/@alarmalarm8757',
  'https://www.instagram.com/alarmalarmmalaga',
];

export const MEMBERS = [
  { name: 'Pablo Rodríguez', roles: ['Vocals', 'Guitar'], url: 'https://www.instagram.com/spongepablo/' },
  { name: 'Alejandro Villegas', roles: ['Drums', 'Backing Vocals'], url: 'https://www.instagram.com/alejandro.villegas.fdez/' },
  { name: 'Mike Thrippleton', roles: ['Bass', 'Backing Vocals'], url: 'https://www.instagram.com/baron.von.birra/' },
];

// Press mentions: add new ones at the top
export const PRESS = [
  {
    outlet: 'Andalucía Información',
    date: '2026-05-18',
    title: 'El punk toma Jerez desde Australia y desde Málaga',
    url: 'https://www.andaluciainformacion.es/cadiz/cadiz-suena-bien/punk-toma-jerez-australia-malaga/202605180949033388274.html',
  },
  {
    outlet: 'El Español de Málaga',
    date: '2024-07-15',
    title: "Tabacalera, Muelle Uno y Ciudad Jardín se llenan de vida y buena música con los directos de 'Brisa en tu barrio'",
    url: 'https://www.elespanol.com/malaga/cultura/20240715/tabacalera-muelle-ciudad-jardin-llenan-vida-buena-musica-directos-brisa-barrio/870663338_0.html',
  },
];

// Gigs: add new ones at the top. Future dates show as upcoming automatically.
export const SHOWS = [
  { date: '2026-05-19', name: 'THE RUMJACKS + ALARM! ALARM!', city: 'Jerez de la Frontera' },
  { date: '2026-01-09', name: 'Sinergy Music Fest I', with: 'Futuras Cuñadas + Picky Pressure', venue: 'Sala Roka', city: 'Málaga' },
  { date: '2025-06-28', name: 'Malaga Shock Festival', with: "Fuzz Division, TV Dangers, The GTO's", venue: 'CSA Las Vegas', city: 'Málaga' },
  { date: '2025-06-07', name: 'Santa Costa Games Fuengirola', with: 'FAiLS!, Ultimo Intento', city: 'Fuengirola' },
  { date: '2025-02-01', name: 'RIP MY TWENTIES FEST 2025', with: 'Evildog, Something about Tsunamis, Málaga idiots', city: 'Torremolinos' },
  { date: '2024-12-21', name: 'Compu Global Hiper Mega Fest 2024', with: 'Fuet!, aggro, néboas, not your business, hast', city: 'Málaga' },
  { date: '2024-12-08', name: 'Xmas Punk', with: 'Discomfort Zone, Not your business, Civilizencia V., Swordlaek', venue: 'La Nave', city: 'Málaga' },
  { date: '2024-08-11', name: 'Pangea tour', with: 'FAiLS!', venue: 'Sala Marte', city: 'Málaga' },
  { date: '2024-07-12', name: 'Brisa en tu barrio Festival', city: 'Málaga' },
  { date: '2024-03-02', name: 'F***ing Punk Festival', with: 'Vicolo, Último Intento', city: 'Málaga' },
];

export const formatDate = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'jp' ? 'ja' : lang === 'en' ? 'en-GB' : lang, {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
