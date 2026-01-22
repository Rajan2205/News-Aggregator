/**
 * i18n Configuration
 * Sets up multi-language support for the application
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import hi from './hi.json';
import gu from './gu.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      gu: { translation: gu },
    },
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false, // React already protects against XSS
    },
  });

// Save language preference when it changes
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('preferredLanguage', lng);
  localStorage.setItem('i18nextLng', lng);
});

// Initialize with stored language
const storedLang = localStorage.getItem('preferredLanguage');
if (storedLang && ['en', 'hi', 'gu'].includes(storedLang)) {
  i18n.changeLanguage(storedLang);
}

export default i18n;
