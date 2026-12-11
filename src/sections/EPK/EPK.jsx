// src/sections/EPK/EPK.jsx
import { useSite } from '../../context/SiteContext';
import PressList from '../../components/PressList';
import { pathFor } from '../../routes';
import { DOSSIER_URL, EMAIL } from '../../data/site';
import styles from './EPK.module.css';
import useTranslation from '../../hooks/useTranslation';

const EPK = () => {
  const { t, language } = useTranslation();
  const { pressKit: assets, loading } = useSite();

  return (
    <div className={styles.epkPage}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('epk_title')}</h1>
        <p className={styles.subtitle}>Alarm! Alarm! | Punk Rock Málaga, Andalucía</p>
        <a href={pathFor('booking', language)} className={styles.downloadButton}>{t('booking_cta')}</a>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('bio_title')}</h2>
        <div className={styles.content}>
          <p>{t('bio_content')}</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('press_kit_title')}</h2>
        <div className={styles.assetsGrid}>
          {loading ? (
            <p className={styles.loading}>{t('loading_downloads')}</p>
          ) : assets.length > 0 ? (
            assets.map((asset) => (
              <div key={asset.id} className={styles.assetItem}>
                <h3>{asset.label.toUpperCase()}</h3>
                <p>{t('asset_promo_text')}</p>
                <a
                  href={`${asset.file_url}?download`}
                  className={styles.downloadButton}
                  aria-label={`Download ${asset.label}`}
                >
                  <i className="fa-solid fa-download"></i> {t('download_label')}
                </a>
              </div>
            ))
          ) : (
            <p className={styles.loading}>{t('downloads_unavailable')}</p>
          )}
          {/* Official static assets */}
           <div className={styles.assetItem}>
             <h3>{t('official_dossier_label')}</h3>
             <p>{t('dossier_description')}</p>
             <a href={DOSSIER_URL} target="_blank" rel="noopener noreferrer" className={styles.downloadButton}>
               <i className="fa-solid fa-file-pdf"></i> {t('view_dossier_label')}
             </a>
           </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('press_title')}</h2>
        <PressList lang={language} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('contact_booking_title')}</h2>
        <div className={styles.content}>
          <p className={styles.contactEmail}>
            <i className="fa-solid fa-envelope"></i> <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('streaming_title')}</h2>
        <div className={styles.playerContainer}>
           <iframe
            src="https://open.spotify.com/embed/artist/6Q3jUbGq2b2MeN2lMBYDxz"
            width="100%"
            height="380"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Spotify EPK Player"
          ></iframe>
        </div>
      </section>

      <footer className={styles.epkFooter}>
        <a href={pathFor('home', language)} className={styles.backLink}>
          <i className="fa-solid fa-arrow-left"></i> {t('back_to_main_site')}
        </a>
      </footer>
    </div>
  );
};

export default EPK;
