import { useTranslation } from 'react-i18next';
import { CheckCircle, Clock, XCircle, Gift, ArrowDown, Settings } from 'lucide-react';
import { formatCurrency, formatRelativeTime } from '../../lib/formatters';
import { cn } from '../../lib/cn';

const TYPE_CONFIG = {
  task_approved: { icon: CheckCircle, color: 'text-accent', bg: 'bg-accent-soft', labelKey: 'wallet.taskApproved' },
  withdrawal_held: { icon: Clock, color: 'text-warn', bg: 'bg-warn-bg', labelKey: 'wallet.withdrawalHeld' },
  withdrawal_paid: { icon: ArrowDown, color: 'text-ink-faint', bg: 'bg-paper-2', labelKey: 'wallet.withdrawalPaid' },
  withdrawal_rejected: { icon: XCircle, color: 'text-danger', bg: 'bg-danger-soft', labelKey: 'wallet.withdrawalRejected' },
  referral_bonus: { icon: Gift, color: 'text-accent', bg: 'bg-accent-soft', labelKey: 'wallet.referralBonus' },
  admin_adjustment: { icon: Settings, color: 'text-blue', bg: 'bg-blue-soft', labelKey: 'wallet.adminAdjustment' },
};

export default function TransactionRow({ transaction }) {
  const { t } = useTranslation();
  const config = TYPE_CONFIG[transaction.type] || TYPE_CONFIG.task_approved;
  const Icon = config.icon;
  const isPositive = transaction.amount > 0;

  return (
    <div className="flex items-center gap-3 py-3">
      <div className={cn('w-9 h-9 rounded-full flex items-center justify-center shrink-0', config.bg)}>
        <Icon className={cn('w-4 h-4', config.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink truncate">{transaction.description}</p>
        <p className="text-xs text-ink-faint">{formatRelativeTime(transaction.date)}</p>
      </div>
      <span className={cn(
        'text-sm font-bold tabular-nums shrink-0',
        isPositive ? 'text-accent' : 'text-ink-soft'
      )}>
        {isPositive ? '+' : ''}{formatCurrency(transaction.amount)}
      </span>
    </div>
  );
}
