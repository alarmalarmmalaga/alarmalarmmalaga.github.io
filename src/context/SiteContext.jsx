import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { fetchSiteData } from '../data/fetchSiteData';
import { parseRoute } from '../routes';

const EMPTY = { strings: {}, albums: [], gridItems: [], pressKit: [], latestNoise: null };
const SiteContext = createContext(null);

// Data is loaded once per visit and shared by every section
export const SiteProvider = ({ path, initialData, children }) => {
  const [data, setData] = useState(initialData || EMPTY);
  const [loading, setLoading] = useState(!initialData);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    fetchSiteData(supabase)
      .then(setData)
      .catch((error) => console.error('Error fetching site data:', error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SiteContext.Provider value={{ ...data, loading, route: parseRoute(path) }}>
      {children}
    </SiteContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSite = () => useContext(SiteContext);
