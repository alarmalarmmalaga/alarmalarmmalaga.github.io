// src/components/LanguageToggle.jsx
import { useSite } from '../context/SiteContext';
import { LANGS, pathFor } from '../routes';
import styles from './LanguageToggle.module.css';

const LanguageToggle = () => {
  const { route } = useSite();

  return (
    <nav className={styles.toggleContainer} aria-label="Language selection">
      {LANGS.map((code) => (
        <a
          key={code}
          href={pathFor(route.page, code, route.slug)}
          className={`${styles.languageLink} ${route.lang === code ? styles.active : ''}`}
          aria-current={route.lang === code ? 'page' : undefined}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </nav>
  );
};

export default LanguageToggle;
