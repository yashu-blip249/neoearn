import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, Camera, X } from 'lucide-react';
import Button from '../ui/Button';

export default function ProofUploader({ onSubmit }) {
  const { t } = useTranslation();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [note, setNote] = useState('');

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  function handleRemove() {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
  }

  function handleSubmit() {
    onSubmit?.({ file, note });
  }

  return (
    <div className="flex flex-col gap-4">
      {!preview ? (
        <label className="flex flex-col items-center gap-3 p-6 border-2 border-dashed border-ink/20 rounded-lg cursor-pointer hover:border-accent hover:bg-accent-soft/30 transition-colors">
          <div className="w-12 h-12 rounded-full bg-paper-2 flex items-center justify-center">
            <Upload className="w-6 h-6 text-ink-faint" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-ink">{t('taskDetail.uploadScreenshot')}</p>
            <p className="text-xs text-ink-faint mt-1">{t('taskDetail.maxSize')}</p>
          </div>
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      ) : (
        <div className="relative">
          <img src={preview} alt="Proof" className="w-full rounded-lg border border-ink/10 max-h-48 object-cover" />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1 bg-black/60 rounded-full text-white hover:bg-black/80 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={t('taskDetail.notePlaceholder')}
        className="w-full bg-paper border-[1.5px] border-ink/20 rounded-lg px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent resize-none h-20"
      />

      <Button onClick={handleSubmit} fullWidth disabled={!file}>
        {t('taskDetail.submit')}
      </Button>
    </div>
  );
}
