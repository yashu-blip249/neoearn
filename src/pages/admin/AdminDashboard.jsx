import { useTranslation } from 'react-i18next';
import { Users, UserCheck, Banknote, Clock } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import Card from '../../components/ui/Card';
import TransactionRow from '../../components/wallet/TransactionRow';
import { ADMIN_USERS, TRANSACTIONS, WITHDRAWALS } from '../../lib/mockData';
import { formatCurrency } from '../../lib/formatters';

export default function AdminDashboard() {
  const { t } = useTranslation();

  const totalUsers = ADMIN_USERS.length;
  const activeToday = ADMIN_USERS.filter((u) => u.status === 'active').length;
  const totalPaid = WITHDRAWALS
    .filter((w) => w.status === 'paid')
    .reduce((s, w) => s + w.amount, 0);
  const pendingWd = WITHDRAWALS.filter((w) => w.status === 'pending').length;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold text-ink">{t('admin.dashboard.title')}</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Users} label={t('admin.dashboard.totalUsers')} value={totalUsers} trend="+12% this week" />
        <StatCard icon={UserCheck} label={t('admin.dashboard.activeToday')} value={activeToday} trend="+3 today" />
        <StatCard icon={Banknote} label={t('admin.dashboard.totalPaid')} value={formatCurrency(totalPaid)} trend="+8% this month" />
        <StatCard icon={Clock} label={t('admin.dashboard.pendingWithdrawals')} value={pendingWd} />
      </div>

      {/* Recent activity */}
      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('admin.dashboard.recentActivity')}</h2>
        <Card className="divide-y divide-ink/5 px-3 p-0">
          {TRANSACTIONS.slice(0, 8).map((tx) => (
            <TransactionRow key={tx.id} transaction={tx} />
          ))}
        </Card>
      </div>
    </div>
  );
}
