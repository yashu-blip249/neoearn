import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import LanguageSelector from './LanguageSelector';
import Avatar from '../ui/Avatar';

export default function Header() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuthStore();

  return (
    <header className="bg-paper border-b border-ink/10 px-4 lg:px-6 h-14 flex items-center justify-between sticky top-0 z-30">
      {/* Logo */}
      <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">N</span>
        </div>
        <span className="text-lg font-bold text-ink hidden sm:block">{t('app.name')}</span>
      </Link>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <LanguageSelector compact />
        {isAuthenticated && (
          <>
            <button className="p-2 rounded-lg hover:bg-paper-2 text-ink-faint transition-colors cursor-pointer">
              <Bell className="w-5 h-5" />
            </button>
            <Link to="/profile">
              <Avatar name={user?.name} size="sm" />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
