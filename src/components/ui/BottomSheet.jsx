import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';

// BottomSheet: slides up from the bottom on mobile
export default function BottomSheet({ isOpen, onClose, title, children, className }) {
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={cn(
          'relative bg-paper w-full sm:max-w-md sm:rounded-xl rounded-t-xl shadow-modal border-t border-ink/10 max-h-[85vh] overflow-y-auto',
          className
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-ink/10">
          <div className="mx-auto w-10 h-1 rounded-full bg-ink/20 sm:hidden absolute top-2 left-1/2 -translate-x-1/2" />
          <h2 className="text-lg font-semibold text-ink mt-2 sm:mt-0">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-paper-2 text-ink-faint hover:text-ink transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
