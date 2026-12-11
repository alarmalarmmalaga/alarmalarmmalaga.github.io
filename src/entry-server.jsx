// Used only at build time by scripts/prerender.js
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { SiteProvider } from './context/SiteContext';

export const render = (path, data) =>
  renderToString(
    <SiteProvider path={path} initialData={data}>
      <App />
    </SiteProvider>,
  );

export * from './routes';
export * from './seo';
export { fetchSiteData } from './data/fetchSiteData';
export { EMAIL, SHOWS, PRESS, PROFILES, MEMBERS, DOSSIER_URL } from './data/site';
