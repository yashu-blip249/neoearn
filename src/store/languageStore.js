import { create } from 'zustand';
import i18n, { LANGUAGES } from '../i18n';

export const useLanguageStore = create((set) => ({
  currentLanguage: i18n.language || 'en',
  languages: LANGUAGES,

  setLanguage: (code) => {
    if (LANGUAGES[code]) {
      i18n.changeLanguage(code);
      set({ currentLanguage: code });
    }
  },

  isRTL: () => {
    const lang = LANGUAGES[i18n.language];
    return lang?.dir === 'rtl';
  },
}));

// Keep store in sync when i18n changes language
i18n.on('languageChanged', (lng) => {
  useLanguageStore.setState({ currentLanguage: lng });
});
