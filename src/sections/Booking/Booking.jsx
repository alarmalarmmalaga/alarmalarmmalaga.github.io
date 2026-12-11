import useTranslation from '../../hooks/useTranslation';
import ShowList from '../../components/ShowList';
import PressList from '../../components/PressList';
import { pathFor } from '../../routes';
import { DOSSIER_URL, EMAIL, SHOWS, VIDEO_IDS } from '../../data/site';
import styles from '../EPK/EPK.module.css';

const Booking = () => {
  const { t, language } = useTranslation();

  const section = (title, children, className = '') => (
    <section className={`${styles.section} ${className}`}>
      <h2 className={styles.sectionTitle}>{t(title)}</h2>
      {children}
    </section>
  );

  return (
    <div className={styles.epkPage}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('booking_h1')}</h1>
        <p className={styles.subtitle}>Punk Rock · Málaga, Andalucía</p>
      </header>

      <div className={styles.content}>
        <p>{t('booking_intro')}</p>
      </div>

      {section('booking_email_title', (
        <div className={styles.content}>
          <p className={styles.contactEmail}><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p>{t('booking_email_hint')}</p>
          <a href={DOSSIER_URL} target="_blank" rel="noopener noreferrer" className={styles.downloadButton}>{t('booking_dossier')}</a>
        </div>
      ))}

      {section('booking_videos', VIDEO_IDS.map((id, i) => (
        <iframe
          key={id}
          className={styles.videoFrame}
          src={`https://www.youtube.com/embed/${id}`}
          title={`Alarm! Alarm! - video ${i + 1}`}
          loading="lazy"
          allow="encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        ></iframe>
      )))}

      {section('press_title', <PressList lang={language} />)}

      {section('booking_shows', <ShowList shows={SHOWS} lang={language} />)}

      {section('faq_title', [1, 2, 3].map((n) => (
        <div key={n} className={styles.content}>
          <h3>{t(`faq_q${n}`)}</h3>
          <p>{t(`faq_a${n}`)}</p>
        </div>
      )), styles.faq)}

      <footer className={styles.epkFooter}>
        <a href={pathFor('home', language)} className={styles.backLink}>{t('back_to_main_site')}</a>
      </footer>
    </div>
  );
};

export default Booking;
