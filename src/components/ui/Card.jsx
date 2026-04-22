import { cn } from '../../lib/cn';

const variants = {
  default: 'bg-paper border-ink/10',
  alt: 'bg-paper-2 border-ink/10',
  accent: 'bg-accent-soft border-accent',
  primary: 'bg-accent border-accent-dark text-white',
};

export default function Card({ children, variant = 'default', className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-lg border-[1.5px] p-4 shadow-card',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
