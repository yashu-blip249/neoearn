import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Globe, Bell, HelpCircle, FileText, Shield, Info, LogOut, ChevronRight,
  ListTodo, Banknote, Users
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useLanguageStore } from '../../store/languageStore';
import { LANGUAGES } from '../../i18n';
import Avatar from '../../components/ui/Avatar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { formatCurrency, formatDate } from '../../lib/formatters';
import { TRANSACTIONS, REFERRALS } from '../../lib/mockData';

function calcTotalEarned(txs) {
  return txs.filter((tx) => tx.amount > 0).reduce((s, tx) => s + tx.amount, 0);
}

export default function Profile() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { currentLanguage, setLanguage } = useLanguageStore();

  const totalEarned = calcTotalEarned(TRANSACTIONS);
  const tasksCompleted = TRANSACTIONS.filter((tx) => tx.type === 'task_approved').length;
  const referralCount = REFERRALS.length;

  const LEVELS = ['Bronze', 'Silver', 'Gold', 'Diamond'];
  const levelIndex = (user?.level || 1) - 1;
  const progress = Math.min(((user?.xp || 0) / 2000) * 100, 100);

  function handleLogout() {
    logout();
    navigate('/');
  }

  const settingsItems = [
    { icon: Globe, label: t('profile.language'), value: LANGUAGES[currentLanguage]?.nativeName },
    { icon: Bell, label: t('profile.notifications') },
    { icon: HelpCircle, label: t('profile.helpSupport') },
    { icon: FileText, label: t('profile.termsConditions') },
    { icon: Shield, label: t('profile.privacyPolicy') },
    { icon: Info, label: t('profile.aboutApp'), value: t('profile.version') },
  ];

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto flex flex-col gap-5">
      {/* User info */}
      <Card className="flex items-center gap-4 p-4">
        <Avatar name={user?.name} size="lg" />
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold text-ink truncate">{user?.name || 'User'}</h1>
          <p className="text-sm text-ink-faint">+91 {user?.phone}</p>
          <p className="text-xs text-ink-faint mt-0.5">
            {t('profile.memberSince', { date: formatDate(user?.joined) })}
          </p>
        </div>
      </Card>

      {/* Level progress */}
      <Card variant="accent" className="p-4">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="accent">{user?.level_name || 'Bronze'}</Badge>
          <span className="text-xs text-accent-darker font-medium">
            {t('dashboard.levelProgress', { current: user?.xp || 0, total: 2000 })}
          </span>
        </div>
        <div className="w-full h-2 bg-accent/20 rounded-full overflow-hidden">
          <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-xs text-accent-darker/70 mt-1.5">
          {t('dashboard.nextLevel', { level: LEVELS[Math.min(levelIndex + 1, LEVELS.length - 1)] })}
        </p>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3">
          <ListTodo className="w-4 h-4 text-ink-faint mx-auto mb-1" />
          <p className="text-lg font-bold text-ink tabular-nums">{tasksCompleted}</p>
          <p className="text-[10px] text-ink-faint">{t('profile.stats.tasksCompleted')}</p>
        </Card>
        <Card className="text-center p-3">
          <Banknote className="w-4 h-4 text-ink-faint mx-auto mb-1" />
          <p className="text-lg font-bold text-accent tabular-nums">{formatCurrency(totalEarned)}</p>
          <p className="text-[10px] text-ink-faint">{t('profile.stats.totalEarned')}</p>
        </Card>
        <Card className="text-center p-3">
          <Users className="w-4 h-4 text-ink-faint mx-auto mb-1" />
          <p className="text-lg font-bold text-ink tabular-nums">{referralCount}</p>
          <p className="text-[10px] text-ink-faint">{t('profile.stats.referrals')}</p>
        </Card>
      </div>

      {/* Settings */}
      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('profile.settings')}</h2>
        <Card className="divide-y divide-ink/5 p-0 overflow-hidden">
          {settingsItems.map((item, i) => (
            <button
              key={i}
              className="flex items-center gap-3 px-4 py-3 w-full hover:bg-paper-2 transition-colors text-left cursor-pointer"
            >
              <item.icon className="w-5 h-5 text-ink-faint shrink-0" />
              <span className="flex-1 text-sm text-ink">{item.label}</span>
              {item.value && <span className="text-xs text-ink-faint">{item.value}</span>}
              <ChevronRight className="w-4 h-4 text-ink-faint shrink-0" />
            </button>
          ))}
        </Card>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-danger border border-danger/20 rounded-lg hover:bg-danger-soft transition-colors cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        {t('profile.logout')}
      </button>
    </div>
  );
}
