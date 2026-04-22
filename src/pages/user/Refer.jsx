import { useTranslation } from 'react-i18next';
import { Copy, Share2, Gift, CheckCircle, Clock } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../hooks/useToast';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import EmptyState from '../../components/ui/EmptyState';
import { REFERRALS } from '../../lib/mockData';
import { formatCurrency } from '../../lib/formatters';

export default function Refer() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const { addToast } = useToast();
  const code = user?.referral_code || 'NEO-XXXXXX';

  const totalEarned = REFERRALS.filter((r) => r.status === 'completed').reduce((s, r) => s + r.earned, 0);

  function handleCopy() {
    navigator.clipboard.writeText(code).catch(() => {});
    addToast(t('refer.copied'), 'success');
  }

  function handleWhatsApp() {
    const text = `Join NeoEarn and start earning! Use my referral code: ${code}. Sign up at neoearn.com`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-bold text-ink">{t('refer.title')}</h1>
        <p className="text-sm text-ink-soft mt-1">{t('refer.subtitle')}</p>
      </div>

      {/* Referral code card */}
      <Card variant="accent" className="text-center py-6">
        <p className="text-xs uppercase tracking-wider text-accent-darker/70 font-medium mb-2">
          {t('refer.yourCode')}
        </p>
        <p className="text-2xl font-bold text-accent-darker tracking-wider font-mono mb-4">{code}</p>
        <div className="flex gap-3 justify-center">
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            <Copy className="w-4 h-4" /> {t('refer.copyCode')}
          </Button>
          <Button variant="whatsapp" size="sm" onClick={handleWhatsApp}>
            <Share2 className="w-4 h-4" /> {t('refer.shareWhatsApp')}
          </Button>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="text-center">
          <p className="text-2xl font-bold text-accent tabular-nums">{formatCurrency(totalEarned)}</p>
          <p className="text-xs text-ink-faint mt-1">{t('refer.totalEarned')}</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold text-ink tabular-nums">{REFERRALS.length}</p>
          <p className="text-xs text-ink-faint mt-1">{t('refer.yourReferrals')}</p>
        </Card>
      </div>

      {/* How it works */}
      <Card variant="alt">
        <h2 className="text-sm font-semibold text-ink mb-3">{t('refer.howItWorks')}</h2>
        <ol className="flex flex-col gap-2.5">
          {[t('refer.step1'), t('refer.step2'), t('refer.step3')].map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-ink-soft">
              <span className="w-6 h-6 rounded-full bg-accent-soft text-accent-darker text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </Card>

      {/* Referral list */}
      <div>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('refer.yourReferrals')}</h2>
        {REFERRALS.length > 0 ? (
          <div className="flex flex-col gap-2">
            {REFERRALS.map((ref) => (
              <Card key={ref.id} className="flex items-center gap-3 p-3">
                <Avatar name={ref.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{ref.name}</p>
                  <p className="text-xs text-ink-faint">
                    {t('refer.tasksCompleted', { count: ref.tasks_completed })}
                  </p>
                </div>
                {ref.status === 'completed' ? (
                  <Badge variant="success">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {formatCurrency(ref.earned)}
                  </Badge>
                ) : (
                  <Badge variant="warning">
                    <Clock className="w-3 h-3 mr-1" />
                    {t('refer.pending_status')}
                  </Badge>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Gift}
            title={t('refer.noReferrals')}
            description={t('refer.noReferralsDesc')}
          />
        )}
      </div>
    </div>
  );
}
