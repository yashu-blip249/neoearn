import { useTranslation } from 'react-i18next';
import { Users, UserCheck, Banknote, Clock } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import Card from '../../components/ui/Card';
import Skeleton from '../../components/ui/Skeleton';
import TransactionRow from '../../components/wallet/TransactionRow';
import { useApi } from '../../hooks/useApi';
import { api } from '../../lib/api';
import { formatCurrency } from '../../lib/formatters';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { data, loading } = useApi(() => api.admin.dashboard());

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{[1,2,3,4].map(i => <Skeleton key={i} className="h-24" />)}</div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  const d = data || {};

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold text-ink">{t('admin.dashboard.title')}</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Users} label={t('admin.dashboard.totalUsers')} value={d.totalUsers || 0} />
        <StatCard icon={UserCheck} label={t('admin.dashboard.pendingWithdrawals')} value={d.pendingWithdrawals || 0} />
        <StatCard icon={Banknote} label={t('admin.dashboard.totalPaid')} value={formatCurrency(d.totalPaid || 0)} />
        <StatCard icon={Clock} label={t('admin.submissions.pending')} value={d.pendingSubmissions || 0} />
      </div>
      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('admin.dashboard.recentActivity')}</h2>
        <Card className="divide-y divide-ink/5 px-3 p-0">
          {(d.recentTransactions || []).map((tx) => (
            <TransactionRow key={tx.id} transaction={{ ...tx, date: tx.createdAt }} />
          ))}
          {(!d.recentTransactions || d.recentTransactions.length === 0) && (
            <p className="text-sm text-ink-faint text-center py-6">No recent activity</p>
          )}
        </Card>
      </div>
    </div>
  );
}
