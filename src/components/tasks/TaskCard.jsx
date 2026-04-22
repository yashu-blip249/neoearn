import { useTranslation } from 'react-i18next';
import { Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../lib/formatters';
import { TASK_CATEGORIES } from '../../lib/mockData';
import { cn } from '../../lib/cn';

export default function TaskCard({ task }) {
  const { t } = useTranslation();
  const cat = TASK_CATEGORIES[task.category] || {};

  return (
    <Link
      to={`/tasks/${task.id}`}
      className="flex items-center gap-3 p-3 bg-paper border-[1.5px] border-ink/10 rounded-lg shadow-card hover:shadow-card-hover hover:border-accent/30 transition-all group"
    >
      {/* Emoji circle */}
      <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0', cat.color)}>
        {cat.emoji}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', cat.color, cat.textColor)}>
            {cat.label}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-ink truncate">{task.title}</h3>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-sm font-bold text-accent tabular-nums">
            {formatCurrency(task.reward)}
          </span>
          <span className="flex items-center gap-1 text-xs text-ink-faint">
            <Clock className="w-3 h-3" />
            {t('tasks.time', { minutes: task.duration })}
          </span>
        </div>
      </div>

      {/* Arrow */}
      <ChevronRight className="w-4 h-4 text-ink-faint group-hover:text-accent shrink-0 transition-colors" />
    </Link>
  );
}
