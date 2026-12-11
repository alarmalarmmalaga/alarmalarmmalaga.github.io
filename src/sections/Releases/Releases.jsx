// src/sections/Releases/Releases.jsx
import { useSite } from '../../context/SiteContext';
import { pathFor, slugify } from '../../routes';
import styles from './Releases.module.css';
import useTranslation from '../../hooks/useTranslation';

const Releases = () => {
  const { t, language } = useTranslation();
  const { albums: releases, loading } = useSite();

  if (loading && releases.length === 0) {
    return (
      <section id="releases" className={styles.releasesSection}>
        <h2 className={styles.sectionTitle}>{t('releases_title')}</h2>
        <p className={styles.loading}>{t('loading_releases')}</p>
      </section>
    );
  }

  return (
    <section id="releases" className={styles.releasesSection}>
      <h2 className={styles.sectionTitle}>{t('releases_title')}</h2>
      <div className={styles.discographyGrid}>
        {releases.map((release) => (
          <article key={release.id} className={styles.discographyItem}>
            <div className={styles.albumCoverWrapper}>
              <img
                src={release.cover_url || ""}
                alt={`${release.title} - Alarm! Alarm!`} width="400" height="400"
                className={styles.albumCover}
                loading="lazy"
              />
              <div className={styles.albumOverlay}>
                <div className={styles.miniLinks}>
                  {release.spotify_link && (
                    <a href={release.spotify_link} target="_blank" rel="noopener noreferrer" className={styles.releaseLink}>
                      <i className="fa-brands fa-spotify"></i> <span>STREAM</span>
                    </a>
                  )}
                  {release.bandcamp_link && (
                    <a href={release.bandcamp_link} target="_blank" rel="noopener noreferrer" className={styles.releaseLink}>
                      <i className="fa-brands fa-bandcamp"></i> <span>BUY</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className={styles.albumInfo}>
              <h3 className={styles.albumTitleMini}>
                <a href={pathFor('album', language, slugify(release.title))} style={{ color: 'inherit' }}>{release.title}</a>
              </h3>
              <p className={styles.albumYearMini}>
                {release.release_date && new Date(release.release_date).getFullYear()}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Releases;
