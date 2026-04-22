import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import { useToast } from '../../hooks/useToast';
import { WITHDRAWALS } from '../../lib/mockData';
import { formatCurrency, formatRelativeTime } from '../../lib/formatters';
import { cn } from '../../lib/cn';

const STATUS_BADGE = { pending: 'warning', paid: 'success', rejected: 'danger' };

export default function AdminWithdrawals() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [wds, setWds] = useState(WITHDRAWALS);
  const [filter, setFilter] = useState('pending');

  const filtered = wds.filter((w) => filter === 'all' || w.status === filter);
  const pendingCount = wds.filter((w) => w.status === 'pending').length;

  function handleAction(id, status) {
    setWds((prev) => prev.map((w) =>
      w.id === id ? { ...w, status, processed: new Date().toISOString() } : w
    ));
    addToast(`Withdrawal ${status}`, status === 'paid' ? 'success' : 'info');
  }

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-bold text-ink">{t('admin.withdrawals.title')}</h1>

      <div className="flex gap-2">
        {['pending', 'paid', 'rejected'].map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
              filter === key ? 'bg-ink text-paper border-ink' : 'bg-paper text-ink-soft border-ink/15 hover:border-accent'
            )}
          >
            {t(`admin.withdrawals.${key}`)}
            {key === 'pending' && pendingCount > 0 && (
              <span className="ml-1.5 bg-warn text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingCount}</span>
            )}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((wd) => (
            <Card key={wd.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-ink">{wd.user}</span>
                    <Badge variant={STATUS_BADGE[wd.status]}>{wd.status}</Badge>
                  </div>
                  <p className="text-lg font-bold text-ink tabular-nums">{formatCurrency(wd.amount)}</p>
                  <p className="text-xs text-ink-faint mt-1">UPI: <span className="font-mono">{wd.upi}</span></p>
                  <p className="text-xs text-ink-faint">{formatRelativeTime(wd.requested)}</p>
                </div>
                {wd.status === 'pending' && (
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" onClick={() => handleAction(wd.id, 'paid')}>
                      <CheckCircle className="w-3.5 h-3.5" /> {t('admin.withdrawals.markPaid')}
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleAction(wd.id, 'rejected')}>
                      <XCircle className="w-3.5 h-3.5" /> {t('admin.withdrawals.reject')}
                    </Button>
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
