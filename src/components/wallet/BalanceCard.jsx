import { cn } from '../../lib/cn';
import { formatCurrency } from '../../lib/formatters';

const variants = {
  primary: 'bg-accent border-accent-dark text-white',
  soft: 'bg-accent-soft border-accent text-accent-darker',
  alt: 'bg-paper-2 border-ink/10 text-ink',
};

export default function BalanceCard({ label, amount, note, variant = 'primary', className }) {
  return (
    <div className={cn('rounded-lg border-[1.5px] p-4', variants[variant], className)}>
      <p className={cn(
        'text-[10px] uppercase tracking-wider font-medium mb-1',
        variant === 'primary' ? 'text-white/70' : 'text-ink-faint'
      )}>
        {label}
      </p>
      <p className="text-2xl font-bold tabular-nums">
        {formatCurrency(amount)}
      </p>
      {note && (
        <p className={cn(
          'text-xs mt-1',
          variant === 'primary' ? 'text-white/70' : 'text-ink-faint'
        )}>
          {note}
        </p>
      )}
    </div>
  );
}
