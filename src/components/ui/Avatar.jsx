import { cn } from '../../lib/cn';

// Avatar: shows initials from a name (e.g., "Priya Sharma" → "PS")
export default function Avatar({ name, size = 'md', className }) {
  const initials = (name || '?')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-accent-soft text-accent-darker font-semibold shrink-0',
        sizes[size],
        className
      )}
    >
      {initials}
    </div>
  );
}
