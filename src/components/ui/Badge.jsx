import { cn } from '../../lib/cn';

const variants = {
  default: 'bg-paper-2 text-ink-soft border-ink/10',
  accent: 'bg-accent-soft text-accent-darker border-accent',
  success: 'bg-accent-soft text-accent-darker border-accent',
  warning: 'bg-warn-bg text-warn-dark border-warn',
  danger: 'bg-danger-soft text-danger border-danger',
  info: 'bg-blue-soft text-blue-700 border-blue',
  active: 'bg-ink text-paper border-ink',
};

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
