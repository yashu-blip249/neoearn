import { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGES } from '../../i18n';
import { useLanguageStore } from '../../store/languageStore';
import { cn } from '../../lib/cn';

export default function LanguageSelector({ compact = false }) {
  const { currentLanguage, setLanguage } = useLanguageStore();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!open) return;
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const current = LANGUAGES[currentLanguage] || LANGUAGES.en;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-ink/15 hover:border-accent text-sm transition-colors cursor-pointer',
          compact ? 'text-xs' : 'text-sm'
        )}
      >
        <Globe className="w-4 h-4 text-ink-faint" />
        <span className="text-ink-soft font-medium">
          {compact ? currentLanguage.toUpperCase() : current.nativeName}
        </span>
      </button>

      {open && (
        <div className="absolute top-full mt-1 right-0 bg-paper border border-ink/10 rounded-lg shadow-modal py-1 z-50 min-w-[160px] max-h-[320px] overflow-y-auto">
          {Object.entries(LANGUAGES).map(([code, lang]) => (
            <button
              key={code}
              onClick={() => { setLanguage(code); setOpen(false); }}
              className={cn(
                'w-full text-left px-3 py-2 text-sm hover:bg-paper-2 transition-colors flex items-center justify-between cursor-pointer',
                currentLanguage === code ? 'text-accent font-semibold bg-accent-soft/30' : 'text-ink'
              )}
            >
              <span>{lang.nativeName}</span>
              <span className="text-xs text-ink-faint">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
