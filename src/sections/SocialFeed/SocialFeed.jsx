// src/sections/SocialFeed/SocialFeed.jsx
import { useSite } from '../../context/SiteContext';
import styles from "./SocialFeed.module.css";
import useTranslation from '../../hooks/useTranslation';

// Small fixed tilt per position
const TILTS = [-1.6, 1.2, -0.7, 1.8, 0.9, -1.3, 1.5, -0.4];

const SocialFeed = () => {
  const { t } = useTranslation();
  const { gridItems: posts, loading } = useSite();

  if (loading && posts.length === 0) {
    return (
      <section id="social" className={styles.socialFeedSection}>
        <h2 className={styles.sectionTitle}>{t('social_title')}</h2>
        <p className={styles.loading}>{t('loading_grid')}</p>
      </section>
    );
  }

  return (
    <section id="social" className={styles.socialFeedSection} aria-label={t('social_title')}>
      <div className={styles.feedContainer}>
        {posts.map((post, index) => (
          <figure
            key={post.id}
            className={styles.gridItem}
            style={{ transform: `rotate(${TILTS[index % TILTS.length]}deg)` }}
          >
            <img
              src={post.image_url || ""}
              alt={post.alt_description || post.caption || t('band_photo_alt')} width="600" height="600"
              loading="lazy"
            />
            <figcaption className={styles.caption}>{post.caption}</figcaption>
          </figure>
        ))}
      </div>
      <footer className={styles.socialFooter}>
        <a
          href="https://www.instagram.com/alarmalarmmalaga/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
        >
          {t('instagram_cta')}
        </a>
      </footer>
    </section>
  );
};

export default SocialFeed;
