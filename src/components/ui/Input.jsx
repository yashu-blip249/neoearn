import { forwardRef } from 'react';
import { cn } from '../../lib/cn';

const Input = forwardRef(function Input({
  label,
  error,
  icon: Icon,
  className,
  ...props
}, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-ink-soft">{label}</label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="absolute left-3 w-4 h-4 text-ink-faint pointer-events-none" />
        )}
        <input
          ref={ref}
          className={cn(
            'w-full bg-paper border-[1.5px] border-ink/20 rounded-lg px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint',
            'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20',
            'transition-colors',
            Icon && 'pl-10',
            error && 'border-danger focus:border-danger focus:ring-danger/20',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-danger">{error}</p>
      )}
    </div>
  );
});

export default Input;
