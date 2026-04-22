import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, ListTodo, Wallet, Gift, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import LanguageSelector from './LanguageSelector';
import Avatar from '../ui/Avatar';
import { cn } from '../../lib/cn';

const NAV_ITEMS = [
  { to: '/dashboard', icon: Home, labelKey: 'nav.home' },
  { to: '/tasks', icon: ListTodo, labelKey: 'nav.tasks' },
  { to: '/wallet', icon: Wallet, labelKey: 'nav.wallet' },
  { to: '/refer', icon: Gift, labelKey: 'nav.refer' },
  { to: '/profile', icon: User, labelKey: 'nav.profile' },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  return (
    <aside className="hidden lg:flex flex-col w-[200px] border-r border-ink/10 bg-paper h-screen sticky top-0 shrink-0">
      {/* Logo */}
      <div className="p-4 border-b border-ink/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-lg font-bold text-ink">{t('app.name')}</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive
                ? 'bg-accent-soft text-accent-darker font-semibold'
                : 'text-ink-soft hover:bg-paper-2 hover:text-ink'
            )}
          >
            <item.icon className="w-5 h-5" />
            {t(item.labelKey)}
          </NavLink>
        ))}
      </nav>

      {/* Bottom: language + user */}
      <div className="p-3 border-t border-ink/10 flex flex-col gap-3">
        <LanguageSelector />
        {user && (
          <div className="flex items-center gap-2 px-1">
            <Avatar name={user.name} size="sm" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink truncate">{user.name || 'User'}</p>
              <p className="text-xs text-ink-faint truncate">+91 {user.phone}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
