import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Inbox } from 'lucide-react';
import BalanceCard from '../../components/wallet/BalanceCard';
import TransactionRow from '../../components/wallet/TransactionRow';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { TRANSACTIONS } from '../../lib/mockData';
import { cn } from '../../lib/cn';

const FILTER_KEYS = ['all', 'earned', 'withdrawn', 'bonuses'];

function filterTx(txs, filter) {
  if (filter === 'all') return txs;
  if (filter === 'earned') return txs.filter((tx) => tx.type === 'task_approved');
  if (filter === 'withdrawn') return txs.filter((tx) => tx.type.startsWith('withdrawal_'));
  if (filter === 'bonuses') return txs.filter((tx) => tx.type === 'referral_bonus' || tx.type === 'admin_adjustment');
  return txs;
}

function calcBalance(txs) {
  let total = 0, pending = 0, withdrawn = 0;
  for (const tx of txs) {
    if (tx.amount > 0) total += tx.amount;
    if (tx.type === 'withdrawal_held') pending += Math.abs(tx.amount);
    if (tx.type === 'withdrawal_paid') withdrawn += Math.abs(tx.amount);
  }
  return { total, available: total - withdrawn - pending, pending, withdrawn };
}

export default function Wallet() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const bal = calcBalance(TRANSACTIONS);
  const filtered = filterTx(TRANSACTIONS, filter);

  const filterLabels = {
    all: t('wallet.allTypes'),
    earned: t('wallet.earned'),
    withdrawn: t('wallet.withdrawn_filter'),
    bonuses: t('wallet.bonuses'),
  };

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-ink">{t('wallet.title')}</h1>
        <Link to="/withdraw">
          <Button size="sm">
            {t('dashboard.withdrawAction')} <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>

      {/* Balance cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <BalanceCard label={t('wallet.totalEarnings')} amount={bal.total} variant="primary" />
        <BalanceCard label={t('wallet.available')} amount={bal.available} variant="soft" />
        <BalanceCard label={t('wallet.pending')} amount={bal.pending} variant="alt" />
        <BalanceCard label={t('wallet.withdrawn')} amount={bal.withdrawn} variant="alt" />
      </div>

      {/* Transaction filters */}
      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('wallet.transactions')}</h2>
        <div className="flex gap-2 mb-4">
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer',
                filter === key
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink-soft border-ink/15 hover:border-accent'
              )}
            >
              {filterLabels[key]}
            </button>
          ))}
        </div>

        {/* Transaction list */}
        {filtered.length > 0 ? (
          <div className="bg-paper border border-ink/10 rounded-lg divide-y divide-ink/5 px-3">
            {filtered.map((tx) => (
              <TransactionRow key={tx.id} transaction={tx} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Inbox}
            title={t('wallet.noTransactions')}
            description={t('wallet.noTransactionsDesc')}
          />
        )}
      </div>
    </div>
  );
}
