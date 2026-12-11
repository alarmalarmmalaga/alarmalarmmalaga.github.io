// src/hooks/useTranslation.js
import { useSite } from '../context/SiteContext';
import { translate } from '../data/translate';

const useTranslation = () => {
  const { strings, route } = useSite();
  const language = route.lang;
  return { t: (key) => translate(strings, key, language), language };
};

export default useTranslation;
