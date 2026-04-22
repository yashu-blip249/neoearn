import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Inbox } from 'lucide-react';
import BalanceCard from '../../components/wallet/BalanceCard';
import TransactionRow from '../../components/wallet/TransactionRow';
import EmptyState from '../../components/ui/EmptyState';
import Skeleton from '../../components/ui/Skeleton';
import Button from '../../components/ui/Button';
import { useApi } from '../../hooks/useApi';
import { api } from '../../lib/api';
import { cn } from '../../lib/cn';

const FILTER_KEYS = ['all', 'earned', 'withdrawn', 'bonuses'];

export default function Wallet() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');

  const { data: bal, loading: balLoading } = useApi(() => api.wallet.balance());
  const { data: txs, loading: txLoading } = useApi(() => api.wallet.transactions({ type: filter === 'all' ? '' : filter }), [filter]);

  const balance = bal || { total: 0, available: 0, pending: 0, withdrawn: 0 };
  const transactions = txs || [];

  const filterLabels = {
    all: t('wallet.allTypes'), earned: t('wallet.earned'),
    withdrawn: t('wallet.withdrawn_filter'), bonuses: t('wallet.bonuses'),
  };

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-ink">{t('wallet.title')}</h1>
        <Link to="/withdraw"><Button size="sm">{t('dashboard.withdrawAction')} <ArrowRight className="w-3.5 h-3.5" /></Button></Link>
      </div>

      {balLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{[1,2,3,4].map(i => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <BalanceCard label={t('wallet.totalEarnings')} amount={balance.total} variant="primary" />
          <BalanceCard label={t('wallet.available')} amount={balance.available} variant="soft" />
          <BalanceCard label={t('wallet.pending')} amount={balance.pending} variant="alt" />
          <BalanceCard label={t('wallet.withdrawn')} amount={balance.withdrawn} variant="alt" />
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('wallet.transactions')}</h2>
        <div className="flex gap-2 mb-4">
          {FILTER_KEYS.map((key) => (
            <button key={key} onClick={() => setFilter(key)}
              className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                filter === key ? 'bg-ink text-paper border-ink' : 'bg-paper text-ink-soft border-ink/15 hover:border-accent')}>
              {filterLabels[key]}
            </button>
          ))}
        </div>

        {txLoading ? (
          <div className="flex flex-col gap-2">{[1,2,3].map(i => <Skeleton key={i} className="h-14" />)}</div>
        ) : transactions.length > 0 ? (
          <div className="bg-paper border border-ink/10 rounded-lg divide-y divide-ink/5 px-3">
            {transactions.map((tx) => <TransactionRow key={tx.id} transaction={{ ...tx, date: tx.createdAt }} />)}
          </div>
        ) : (
          <EmptyState icon={Inbox} title={t('wallet.noTransactions')} description={t('wallet.noTransactionsDesc')} />
        )}
      </div>
    </div>
  );
}
