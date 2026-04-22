import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ListTodo, Wallet as WalletIcon, Gift } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import BalanceCard from '../../components/wallet/BalanceCard';
import TransactionRow from '../../components/wallet/TransactionRow';
import TaskCard from '../../components/tasks/TaskCard';
import Skeleton from '../../components/ui/Skeleton';
import { useApi } from '../../hooks/useApi';
import { api } from '../../lib/api';

const QUICK_ACTIONS = [
  { to: '/tasks', icon: ListTodo, labelKey: 'dashboard.browseTasksAction', color: 'bg-blue-soft text-blue-700' },
  { to: '/withdraw', icon: WalletIcon, labelKey: 'dashboard.withdrawAction', color: 'bg-accent-soft text-accent-darker' },
  { to: '/refer', icon: Gift, labelKey: 'dashboard.referAction', color: 'bg-warn-bg text-warn-dark' },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  const { data: bal, loading: balLoading } = useApi(() => api.wallet.balance());
  const { data: tasks, loading: tasksLoading } = useApi(() => api.tasks.list());
  const { data: txs, loading: txLoading } = useApi(() => api.wallet.transactions({ limit: '5' }));

  const LEVELS = ['Bronze', 'Silver', 'Gold', 'Diamond'];
  const levelIndex = (user?.level || 1) - 1;
  const nextLevel = LEVELS[Math.min(levelIndex + 1, LEVELS.length - 1)];

  const activeTasks = (tasks || []).slice(0, 3);
  const recentTx = txs || [];
  const balance = bal || { total: 0, available: 0, pending: 0 };

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto flex flex-col gap-6">
      {/* Greeting */}
      <div>
        <h1 className="text-xl font-bold text-ink">
          {t('dashboard.greeting', { name: user?.name?.split(' ')[0] || 'User' })}
        </h1>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs font-medium text-accent bg-accent-soft px-2 py-0.5 rounded-full">
            {user?.level_name || 'Bronze'} — {t('dashboard.level', { level: user?.level || 1 })}
          </span>
          <span className="text-xs text-ink-faint">
            {t('dashboard.nextLevel', { level: nextLevel })}
          </span>
        </div>
      </div>

      {/* Balance cards */}
      {balLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Skeleton className="h-24" /><Skeleton className="h-24" /><Skeleton className="h-24" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <BalanceCard label={t('dashboard.totalEarnings')} amount={balance.total} variant="primary" />
          <BalanceCard label={t('dashboard.availableBalance')} amount={balance.available} variant="soft" />
          <BalanceCard label={t('dashboard.pendingBalance')} amount={balance.pending} variant="alt" />
        </div>
      )}

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('dashboard.quickActions')}</h2>
        <div className="grid grid-cols-3 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="flex flex-col items-center gap-2 p-3 rounded-lg border border-ink/10 hover:border-accent/30 hover:shadow-card-hover transition-all"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${action.color}`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-ink text-center">{t(action.labelKey)}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Active tasks */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink">{t('dashboard.activeTasks')}</h2>
          <Link to="/tasks" className="text-xs text-accent font-medium flex items-center gap-1 hover:text-accent-dark">
            {t('dashboard.viewAll')} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        {tasksLoading ? (
          <div className="flex flex-col gap-2"><Skeleton className="h-16" /><Skeleton className="h-16" /><Skeleton className="h-16" /></div>
        ) : (
          <div className="flex flex-col gap-2">
            {activeTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>

      {/* Recent transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink">{t('dashboard.recentTransactions')}</h2>
          <Link to="/wallet" className="text-xs text-accent font-medium flex items-center gap-1 hover:text-accent-dark">
            {t('dashboard.viewAll')} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        {txLoading ? (
          <div className="flex flex-col gap-2"><Skeleton className="h-14" /><Skeleton className="h-14" /><Skeleton className="h-14" /></div>
        ) : recentTx.length > 0 ? (
          <div className="bg-paper border border-ink/10 rounded-lg divide-y divide-ink/5 px-3">
            {recentTx.map((tx) => (
              <TransactionRow key={tx.id} transaction={{ ...tx, date: tx.createdAt }} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-faint text-center py-6">{t('dashboard.noTransactions')}</p>
        )}
      </div>
    </div>
  );
}
