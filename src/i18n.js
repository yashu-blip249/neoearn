import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import all locale files
import en from './locales/en.json';
import hi from './locales/hi.json';
import bn from './locales/bn.json';
import ta from './locales/ta.json';
import te from './locales/te.json';
import mr from './locales/mr.json';
import gu from './locales/gu.json';
import kn from './locales/kn.json';
import ml from './locales/ml.json';
import pa from './locales/pa.json';
import or_ from './locales/or.json';
import ur from './locales/ur.json';

// Map of language codes to their font class and direction
export const LANGUAGES = {
  en: { name: 'English', nativeName: 'English', fontClass: 'font-en', dir: 'ltr' },
  hi: { name: 'Hindi', nativeName: 'हिन्दी', fontClass: 'font-hi', dir: 'ltr' },
  bn: { name: 'Bengali', nativeName: 'বাংলা', fontClass: 'font-bn', dir: 'ltr' },
  ta: { name: 'Tamil', nativeName: 'தமிழ்', fontClass: 'font-ta', dir: 'ltr' },
  te: { name: 'Telugu', nativeName: 'తెలుగు', fontClass: 'font-te', dir: 'ltr' },
  mr: { name: 'Marathi', nativeName: 'मराठी', fontClass: 'font-mr', dir: 'ltr' },
  gu: { name: 'Gujarati', nativeName: 'ગુજરાતી', fontClass: 'font-gu', dir: 'ltr' },
  kn: { name: 'Kannada', nativeName: 'ಕನ್ನಡ', fontClass: 'font-kn', dir: 'ltr' },
  ml: { name: 'Malayalam', nativeName: 'മലയാളം', fontClass: 'font-ml', dir: 'ltr' },
  pa: { name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', fontClass: 'font-pa', dir: 'ltr' },
  or: { name: 'Odia', nativeName: 'ଓଡ଼ିଆ', fontClass: 'font-or', dir: 'ltr' },
  ur: { name: 'Urdu', nativeName: 'اردو', fontClass: 'font-ur', dir: 'rtl' },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      bn: { translation: bn },
      ta: { translation: ta },
      te: { translation: te },
      mr: { translation: mr },
      gu: { translation: gu },
      kn: { translation: kn },
      ml: { translation: ml },
      pa: { translation: pa },
      or: { translation: or_ },
      ur: { translation: ur },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'neoearn-language',
    },
  });

// Apply font class and direction when language changes
function applyLanguageSettings(lng) {
  const lang = LANGUAGES[lng] || LANGUAGES.en;
  const html = document.documentElement;

  // Remove all font classes, then add the right one
  Object.values(LANGUAGES).forEach((l) => html.classList.remove(l.fontClass));
  html.classList.add(lang.fontClass);

  // Set direction (RTL for Urdu)
  html.setAttribute('dir', lang.dir);
  html.setAttribute('lang', lng);
}

// Apply on init
applyLanguageSettings(i18n.language);

// Apply on every language change
i18n.on('languageChanged', applyLanguageSettings);

export default i18n;
