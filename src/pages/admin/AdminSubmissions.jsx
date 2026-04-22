import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle, Clock, Eye } from 'lucide-react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import { useToast } from '../../hooks/useToast';
import { SUBMISSIONS } from '../../lib/mockData';
import { formatRelativeTime } from '../../lib/formatters';
import { cn } from '../../lib/cn';

const STATUS_BADGE = {
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
};

export default function AdminSubmissions() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [subs, setSubs] = useState(SUBMISSIONS);
  const [filter, setFilter] = useState('pending');

  const filtered = subs.filter((s) => filter === 'all' || s.status === filter);
  const pendingCount = subs.filter((s) => s.status === 'pending').length;

  function handleAction(id, action) {
    setSubs((prev) => prev.map((s) =>
      s.id === id ? { ...s, status: action } : s
    ));
    addToast(`Submission ${action}`, action === 'approved' ? 'success' : 'info');
  }

  const filterButtons = [
    { key: 'pending', label: t('admin.submissions.pending'), count: pendingCount },
    { key: 'approved', label: t('admin.submissions.approved') },
    { key: 'rejected', label: t('admin.submissions.rejected') },
  ];

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-bold text-ink">{t('admin.submissions.title')}</h1>

      {/* Filters */}
      <div className="flex gap-2">
        {filterButtons.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
              filter === f.key ? 'bg-ink text-paper border-ink' : 'bg-paper text-ink-soft border-ink/15 hover:border-accent'
            )}
          >
            {f.label}
            {f.count != null && f.count > 0 && (
              <span className="ml-1.5 bg-warn text-white text-[10px] px-1.5 py-0.5 rounded-full">{f.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* Submission cards */}
      {filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((sub) => (
            <Card key={sub.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-ink">{sub.user}</span>
                    <Badge variant={STATUS_BADGE[sub.status]}>{sub.status}</Badge>
                  </div>
                  <p className="text-sm text-ink-soft truncate">{sub.task_title}</p>
                  {sub.note && <p className="text-xs text-ink-faint mt-1">"{sub.note}"</p>}
                  <p className="text-xs text-ink-faint mt-1">{formatRelativeTime(sub.submitted)}</p>
                </div>

                {sub.status === 'pending' && (
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" onClick={() => handleAction(sub.id, 'approved')}>
                      <CheckCircle className="w-3.5 h-3.5" /> {t('admin.submissions.approve')}
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleAction(sub.id, 'rejected')}>
                      <XCircle className="w-3.5 h-3.5" /> {t('admin.submissions.reject')}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Clock}
          title={t('admin.submissions.noSubmissions')}
        />
      )}
    </div>
  );
}
