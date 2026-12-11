// src/sections/Video/Video.jsx
import styles from './Video.module.css';
import useTranslation from '../../hooks/useTranslation';
import { VIDEO_IDS } from '../../data/site';

const Video = () => {
  const { t } = useTranslation();
  const [videoId1, videoId2] = VIDEO_IDS;

  return (
    <section id="video" className={styles.videoSection}>
      <h2 className={styles.sectionTitle}>{t('video_title')}</h2>
      <div className={styles.videoGrid}>
        <div className={`${styles.videoWrapper} ${styles.videoWrapperLarge}`}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId1}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Alarm! Alarm! - video 1"
            loading="lazy"
          ></iframe>
        </div>
        <div className={`${styles.videoWrapper} ${styles.videoWrapperSmall}`}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId2}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Alarm! Alarm! - video 2"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Video;
