// src/i18n.js

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Importing translation files
import en from '../../public/locales/en/translation.json';
// import zh from '../../public/';
import es from '../../public/locales/translation_spanish.json';
import ru from '../../public/locales/translation_russian.json'
import fa from '../../public/locales/translation_persian.json'
import tr from '../../public/locales/translation_turkish.json'
import hi from '../../public/locales/translation_hindi.json'
import ba from '../../public/locales/translation_bengali.json'
import ge from '../../public/locales/translation_german.json'

const savedLanguage = localStorage.getItem('languageCode') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      // zh: { translation: zh },
      es: { translation: es },
      ru: { translation: ru },
      fa: { translation: fa },
      tr: { translation: tr },
      hi: { translation: hi },
      ba: { translation: ba },
      ge: { translation: ge }, 
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
