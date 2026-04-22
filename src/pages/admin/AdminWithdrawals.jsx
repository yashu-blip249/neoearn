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
import { formatCurrency, formatRelativeTime } from '../../lib/formatters';
import { cn } from '../../lib/cn';

const STATUS_BADGE = { pending: 'warning', paid: 'success', rejected: 'danger' };

export default function AdminWithdrawals() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [filter, setFilter] = useState('pending');
  const { data: wds, loading, refetch } = useApi(() => api.admin.withdrawals.list(filter), [filter]);

  async function handleAction(id, action) {
    try {
      await api.admin.withdrawals.action(id, action);
      addToast(`Withdrawal ${action}`, action === 'paid' ? 'success' : 'info');
      refetch();
    } catch (err) { addToast(err.message, 'error'); }
  }

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-bold text-ink">{t('admin.withdrawals.title')}</h1>
      <div className="flex gap-2">
        {['pending', 'paid', 'rejected'].map((key) => (
          <button key={key} onClick={() => setFilter(key)}
            className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
              filter === key ? 'bg-ink text-paper border-ink' : 'bg-paper text-ink-soft border-ink/15 hover:border-accent')}>
            {t(`admin.withdrawals.${key}`)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">{[1,2,3].map(i => <Skeleton key={i} className="h-24" />)}</div>
      ) : (wds || []).length > 0 ? (
        <div className="flex flex-col gap-3">
          {(wds || []).map((wd) => (
            <Card key={wd.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-ink">{wd.user?.name || 'User'}</span>
                    <Badge variant={STATUS_BADGE[wd.status]}>{wd.status}</Badge>
                  </div>
                  <p className="text-lg font-bold text-ink tabular-nums">{formatCurrency(wd.amount)}</p>
                  <p className="text-xs text-ink-faint mt-1">UPI: <span className="font-mono">{wd.upi}</span></p>
                  <p className="text-xs text-ink-faint">{formatRelativeTime(wd.requestedAt)}</p>
                </div>
                {wd.status === 'pending' && (
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" onClick={() => handleAction(wd.id, 'paid')}><CheckCircle className="w-3.5 h-3.5" /> {t('admin.withdrawals.markPaid')}</Button>
                    <Button size="sm" variant="danger" onClick={() => handleAction(wd.id, 'rejected')}><XCircle className="w-3.5 h-3.5" /> {t('admin.withdrawals.reject')}</Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState icon={Clock} title={t('admin.withdrawals.noWithdrawals')} />
      )}
    </div>
  );
}
