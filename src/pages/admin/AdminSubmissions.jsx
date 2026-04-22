import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import { useToast } from '../../hooks/useToast';
import { useApi } from '../../hooks/useApi';
import { api } from '../../lib/api';
import { formatRelativeTime } from '../../lib/formatters';
import { cn } from '../../lib/cn';

const STATUS_BADGE = { pending: 'warning', approved: 'success', rejected: 'danger' };

export default function AdminSubmissions() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [filter, setFilter] = useState('pending');
  const { data: subs, loading, refetch } = useApi(() => api.admin.submissions.list(filter), [filter]);

  async function handleAction(id, action) {
    try {
      await api.admin.submissions.action(id, action);
      addToast(`Submission ${action}`, action === 'approved' ? 'success' : 'info');
      refetch();
    } catch (err) { addToast(err.message, 'error'); }
  }

  const filtered = subs || [];

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-bold text-ink">{t('admin.submissions.title')}</h1>
      <div className="flex gap-2">
        {['pending', 'approved', 'rejected'].map((key) => (
          <button key={key} onClick={() => setFilter(key)}
            className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
              filter === key ? 'bg-ink text-paper border-ink' : 'bg-paper text-ink-soft border-ink/15 hover:border-accent')}>
            {t(`admin.submissions.${key}`)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">{[1,2,3].map(i => <Skeleton key={i} className="h-24" />)}</div>
      ) : filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((sub) => (
            <Card key={sub.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-ink">{sub.user?.name || 'User'}</span>
                    <Badge variant={STATUS_BADGE[sub.status]}>{sub.status}</Badge>
                  </div>
                  <p className="text-sm text-ink-soft truncate">{sub.task?.title}</p>
                  {sub.note && <p className="text-xs text-ink-faint mt-1">"{sub.note}"</p>}
                  <p className="text-xs text-ink-faint mt-1">{formatRelativeTime(sub.createdAt)}</p>
                </div>
                {sub.status === 'pending' && (
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" onClick={() => handleAction(sub.id, 'approved')}><CheckCircle className="w-3.5 h-3.5" /> {t('admin.submissions.approve')}</Button>
                    <Button size="sm" variant="danger" onClick={() => handleAction(sub.id, 'rejected')}><XCircle className="w-3.5 h-3.5" /> {t('admin.submissions.reject')}</Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState icon={Clock} title={t('admin.submissions.noSubmissions')} />
      )}
    </div>
  );
}
