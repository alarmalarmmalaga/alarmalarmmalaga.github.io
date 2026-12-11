import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import './index.css';
import App from './App.jsx';
import { SiteProvider } from './context/SiteContext';

// The prerendered HTML is for crawlers and first paint; React renders over it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteProvider path={window.location.pathname} initialData={window.__SITE_DATA__}>
      <App />
    </SiteProvider>
  </StrictMode>,
);
