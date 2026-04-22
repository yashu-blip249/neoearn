import { cn } from '../../lib/cn';

export default function StatCard({ icon: Icon, label, value, trend, className }) {
  return (
    <div className={cn('bg-paper border-[1.5px] border-ink/10 rounded-lg p-4 shadow-card', className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs uppercase tracking-wider text-ink-faint font-medium">{label}</span>
        {Icon && <Icon className="w-4 h-4 text-ink-faint" />}
      </div>
      <p className="text-2xl font-bold text-ink tabular-nums">{value}</p>
      {trend && (
        <p className={cn(
          'text-xs mt-1 font-medium',
          trend.startsWith('+') ? 'text-accent' : 'text-danger'
        )}>
          {trend}
        </p>
      )}
    </div>
  );
}
