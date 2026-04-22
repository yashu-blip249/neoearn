import { LANGUAGES } from '../i18n';
import { useLanguageStore } from '../store/languageStore';

// Returns true when current language is RTL (Urdu)
export function useRTL() {
  const currentLanguage = useLanguageStore((s) => s.currentLanguage);
  return LANGUAGES[currentLanguage]?.dir === 'rtl';
}
