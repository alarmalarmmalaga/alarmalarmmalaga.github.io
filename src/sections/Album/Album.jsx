import { useSite } from '../../context/SiteContext';
import useTranslation from '../../hooks/useTranslation';
import { pathFor, slugify } from '../../routes';
import styles from '../EPK/EPK.module.css';

const Album = () => {
  const { albums, route, loading } = useSite();
  const { t, language } = useTranslation();
  const album = albums.find((a) => slugify(a.title) === route.slug);

  return (
    <div className={styles.epkPage}>
      {album ? (
        <article>
          <header className={styles.header}>
            <h1 className={styles.title}>{album.title}</h1>
            <p className={styles.subtitle}>
              Alarm! Alarm! · {album.release_type} {album.release_date?.slice(0, 4)}
            </p>
          </header>
          <img src={album.cover_url} alt={`${album.title} - Alarm! Alarm!`} width="400" height="400" style={{ maxWidth: '100%', height: 'auto' }} />
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('tracklist_title')}</h2>
            <ol className={styles.content}>
              {album.songs.map((song) => (
                <li key={song.title}>{song.title}{song.duration && ` (${song.duration})`}</li>
              ))}
            </ol>
            {album.spotify_link && (
              <a href={album.spotify_link} target="_blank" rel="noopener noreferrer" className={styles.downloadButton}>{t('listen_on_spotify')}</a>
            )}{' '}
            {album.bandcamp_link && (
              <a href={album.bandcamp_link} target="_blank" rel="noopener noreferrer" className={styles.downloadButton}>{t('buy_bandcamp')}</a>
            )}
          </section>
        </article>
      ) : (
        <p>{loading ? t('loading_releases') : ''}</p>
      )}
      <footer className={styles.epkFooter}>
        <a href={pathFor('home', language)} className={styles.backLink}>{t('back_to_main_site')}</a>
      </footer>
    </div>
  );
};

export default Album;
