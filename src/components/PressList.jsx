import { PRESS, formatDate } from '../data/site';
import styles from '../sections/EPK/EPK.module.css';

const PressList = ({ lang }) => (
  <ul className={styles.linkList}>
    {PRESS.map((item) => (
      <li key={item.url}>
        <a href={item.url} target="_blank" rel="noopener noreferrer" lang="es">{item.title}</a>
        <span> {item.outlet}, <time dateTime={item.date}>{formatDate(item.date, lang)}</time></span>
      </li>
    ))}
  </ul>
);

export default PressList;
