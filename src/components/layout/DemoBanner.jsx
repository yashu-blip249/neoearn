import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

export default function DemoBanner() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('neoearn-demo-dismissed') === 'true';
  });

  function handleDismiss() {
    setDismissed(true);
    localStorage.setItem('neoearn-demo-dismissed', 'true');
  }

  if (dismissed) return null;

  return (
    <div className="bg-warn-bg border-b-2 border-warn px-4 py-2 flex items-center justify-center gap-3 text-warn-dark text-xs font-medium relative z-40">
      <span className="text-center flex-1">{t('demo.banner')}</span>
      <button
        onClick={handleDismiss}
        className="p-0.5 hover:bg-warn/20 rounded transition-colors shrink-0 cursor-pointer"
        aria-label={t('demo.dismiss')}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
