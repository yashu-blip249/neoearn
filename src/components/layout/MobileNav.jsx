import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, ListTodo, Wallet, Gift, User } from 'lucide-react';
import { cn } from '../../lib/cn';

const NAV_ITEMS = [
  { to: '/dashboard', icon: Home, labelKey: 'nav.home' },
  { to: '/tasks', icon: ListTodo, labelKey: 'nav.tasks' },
  { to: '/wallet', icon: Wallet, labelKey: 'nav.wallet' },
  { to: '/refer', icon: Gift, labelKey: 'nav.refer' },
  { to: '/profile', icon: User, labelKey: 'nav.profile' },
];

export default function MobileNav() {
  const { t } = useTranslation();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-paper border-t border-ink/10 z-30 safe-area-bottom">
      <div className="flex items-center justify-around h-14">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] font-medium transition-colors relative',
              isActive ? 'text-accent' : 'text-ink-faint'
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-accent rounded-full" />
                )}
                <item.icon className="w-5 h-5" />
                <span>{t(item.labelKey)}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
