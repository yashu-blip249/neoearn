// Simple className merger — joins strings and filters out falsy values
// Usage: cn('base-class', isActive && 'active', isHidden && 'hidden')
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
