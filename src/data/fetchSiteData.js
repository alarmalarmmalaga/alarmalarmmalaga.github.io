// Shared by the browser and the build, so both show the same content
export async function fetchSiteData(supabase) {
  const results = await Promise.all([
    supabase.from('albums').select('*, songs(*)').order('release_date', { ascending: false }),
    supabase.from('brutalist_grid').select('*').order('created_at', { ascending: false }).limit(8),
    supabase.from('press_kit').select('*'),
    supabase.from('latest_noise').select('*').order('created_at', { ascending: false }).limit(1),
    supabase.from('site_strings').select('*'),
  ]);
  const failed = results.find((r) => r.error);
  if (failed) throw failed.error;

  const [albums, grid, press, noise, strings] = results.map((r) => r.data || []);
  return {
    albums: albums.map((album) => ({
      ...album,
      songs: [...(album.songs || [])].sort((a, b) => (a.track_number || 0) - (b.track_number || 0)),
    })),
    gridItems: grid,
    pressKit: press,
    latestNoise: noise[0] || null,
    strings: Object.fromEntries(strings.map((row) => [row.key, row])),
  };
}
