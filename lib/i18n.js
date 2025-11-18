import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enTranslation from '../locales/en/translation.json';

// Avoid duplicate initialization on the server-side
const isServer = typeof window === 'undefined';
const i18nInstance = i18n.createInstance();

// Initialize i18next only on the client-side
if (!isServer && !i18n.isInitialized) {
  i18nInstance
    // Pass the i18n instance to react-i18next
    .use(initReactI18next)
    // Initialization
    .init({
      resources: {
        en: {
          translation: enTranslation
        }
      },
      lng: 'en',
      fallbackLng: 'en',
      debug: process.env.NODE_ENV === 'development',

      interpolation: {
        escapeValue: false // Do not escape HTML
      }
    });
}

export default i18nInstance;
