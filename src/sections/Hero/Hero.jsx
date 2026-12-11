import useTranslation from '../../hooks/useTranslation';
import { pathFor } from '../../routes';
import styles from './Hero.module.css';

const Hero = () => {
  const { t, language } = useTranslation();

  return (
    <header className={`${styles.heroSection} hero-section-stable`}>
      <div className={styles.heroContent}>
        <h1 className={`${styles.bandName} band-name-stable`}>Alarm! Alarm!</h1>
        <p className={styles.heroLine}>{t('hero_line')}</p>
        <a className={styles.heroCta} href={pathFor('booking', language)}>{t('booking_cta')}</a>
      </div>
    </header>
  );
};

export default Hero;
