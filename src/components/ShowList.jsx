import styles from '../sections/Tour/Tour.module.css';
import { formatDate } from '../data/site';

const ShowList = ({ shows, lang, className = '' }) => (
  <ul className={`${styles.showList} ${className}`}>
    {shows.map((show) => (
      <li key={show.date + show.name}>
        <time dateTime={show.date}>{formatDate(show.date, lang)}</time>: <strong>{show.name}</strong>
        {show.with && ` (${show.with})`}
        {' · '}
        {[show.venue, show.city].filter(Boolean).join(', ')}
      </li>
    ))}
  </ul>
);

export default ShowList;
