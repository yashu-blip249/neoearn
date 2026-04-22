import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/cn';

const FILTERS = [
  { key: 'all', labelKey: 'tasks.filterAll' },
  { key: 'app_install', labelKey: 'tasks.filterAppInstall' },
  { key: 'survey', labelKey: 'tasks.filterSurvey' },
  { key: 'review', labelKey: 'tasks.filterReview' },
  { key: 'social_media', labelKey: 'tasks.filterSocialMedia' },
  { key: 'fintech_signup', labelKey: 'tasks.filterFintechSignup' },
  { key: 'data_entry', labelKey: 'tasks.filterDataEntry' },
];

export default function TaskFilters({ active, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {FILTERS.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onChange(filter.key)}
          className={cn(
            'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors cursor-pointer',
            active === filter.key
              ? 'bg-ink text-paper border-ink'
              : 'bg-paper text-ink-soft border-ink/15 hover:border-accent hover:text-accent'
          )}
        >
          {t(filter.labelKey)}
        </button>
      ))}
    </div>
  );
}
