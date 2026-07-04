import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LOCALE } from '@cubic/shared';
import enCommon from '@/locales/en/common.json';
import ukCommon from '@/locales/uk/common.json';

i18n.use(initReactI18next).init({
  resources: {
    uk: { common: ukCommon },
    en: { common: enCommon },
  },
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});

export default i18n;
