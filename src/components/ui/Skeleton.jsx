import { cn } from '../../lib/cn';

// Skeleton: animated placeholder shown while content is loading
// Usage: <Skeleton className="h-4 w-32" /> for a text line
//        <Skeleton className="h-20 w-full" /> for a card
export default function Skeleton({ className }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-ink/5',
        className
      )}
    />
  );
}
