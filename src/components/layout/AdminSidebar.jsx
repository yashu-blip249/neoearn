import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TrendingUp, ListTodo, CheckCircle, Wallet, Users, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import LanguageSelector from './LanguageSelector';
import Avatar from '../ui/Avatar';
import { cn } from '../../lib/cn';

const NAV_ITEMS = [
  { to: '/admin', icon: TrendingUp, labelKey: 'adminNav.overview', end: true },
  { to: '/admin/tasks', icon: ListTodo, labelKey: 'adminNav.tasks' },
  { to: '/admin/submissions', icon: CheckCircle, labelKey: 'adminNav.submissions' },
  { to: '/admin/withdrawals', icon: Wallet, labelKey: 'adminNav.withdrawals' },
  { to: '/admin/users', icon: Users, labelKey: 'adminNav.users' },
];

export default function AdminSidebar() {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();

  return (
    <aside className="hidden lg:flex flex-col w-[200px] border-r border-admin-border bg-admin-dark h-screen sticky top-0 shrink-0">
      {/* Logo */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <div>
            <span className="text-lg font-bold text-white">{t('app.name')}</span>
            <span className="text-[10px] text-warn-bg ml-1.5 uppercase tracking-wider font-medium">Admin</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive
                ? 'bg-white/10 text-white font-semibold'
                : 'text-white/60 hover:bg-white/5 hover:text-white/80'
            )}
          >
            <item.icon className="w-5 h-5" />
            {t(item.labelKey)}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10 flex flex-col gap-3">
        <LanguageSelector />
        {user && (
          <div className="flex items-center gap-2 px-1">
            <Avatar name={user.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-white/5 rounded-lg transition-colors w-full cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          {t('nav.logout')}
        </button>
      </div>
    </aside>
  );
}
