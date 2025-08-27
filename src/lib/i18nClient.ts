'use client';

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Load resources from public/locales
const resources = {
  en: { common: require('../../public/locales/en/common.json') },
  kh: { common: require('../../public/locales/kh/common.json') },
};

// Initialize once on the client
if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: 'en',
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
      defaultNS: 'common',
      ns: ['common'],
      react: { useSuspense: false },
    })
    .catch(() => {});
}

export default i18n;
