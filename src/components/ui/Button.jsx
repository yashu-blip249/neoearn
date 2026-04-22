import { cn } from '../../lib/cn';

const variants = {
  primary: 'bg-accent text-white border-accent-dark hover:bg-accent-dark active:bg-accent-darker',
  secondary: 'bg-paper text-ink border-ink/20 hover:border-accent hover:text-accent',
  ghost: 'bg-transparent text-ink-soft border-transparent hover:bg-paper-2',
  danger: 'bg-danger text-white border-danger hover:bg-red-600',
  whatsapp: 'bg-whatsapp text-white border-whatsapp-dark hover:bg-whatsapp-dark',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  className,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold rounded-lg border-[1.5px] transition-colors cursor-pointer',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        (disabled || loading) && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
