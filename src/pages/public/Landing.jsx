import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle, Smartphone, ClipboardList, Banknote, Users, Star, Clock } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import LanguageSelector from '../../components/layout/LanguageSelector';
import Button from '../../components/ui/Button';
import TaskCard from '../../components/tasks/TaskCard';
import { TASKS } from '../../lib/mockData';

const FEATURED_TASKS = TASKS.slice(0, 4);

const STEPS = [
  { icon: Smartphone, titleKey: 'landing.step1Title', descKey: 'landing.step1Desc', num: '1' },
  { icon: ClipboardList, titleKey: 'landing.step2Title', descKey: 'landing.step2Desc', num: '2' },
  { icon: Banknote, titleKey: 'landing.step3Title', descKey: 'landing.step3Desc', num: '3' },
];

const PRESS = ['TechIndia', 'YourStory', 'Inc42', 'Moneycontrol'];

export default function Landing() {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="min-h-screen">
      {/* ── Top Nav ── */}
      <header className="sticky top-0 z-20 bg-paper/80 backdrop-blur-md border-b border-ink/5">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="text-lg font-bold text-ink">{t('app.name')}</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-ink-soft">
            <a href="#how-it-works" className="hover:text-accent transition-colors">{t('nav.howItWorks')}</a>
            <a href="#tasks" className="hover:text-accent transition-colors">{t('nav.tasks')}</a>
            <a href="#faq" className="hover:text-accent transition-colors">{t('nav.faq')}</a>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector compact />
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button size="sm">{t('nav.home')}</Button>
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden sm:block">
                  <Button variant="ghost" size="sm">{t('nav.login')}</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">{t('nav.getStarted')}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight tracking-tight">
            {t('landing.heroTitle')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ink-soft max-w-lg mx-auto leading-relaxed">
            {t('landing.heroSubtitle')}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register">
              <Button size="lg" className="gap-2">
                {t('landing.getStarted')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="secondary" size="lg">{t('landing.learnMore')}</Button>
            </a>
          </div>

          {/* Social proof pills */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-soft rounded-full text-sm font-medium text-accent-darker">
              <Users className="w-4 h-4" />
              {t('landing.socialProof.users')}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-soft rounded-full text-sm font-medium text-accent-darker">
              <Banknote className="w-4 h-4" />
              {t('landing.socialProof.paid')}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-soft rounded-full text-sm font-medium text-accent-darker">
              <Star className="w-4 h-4" />
              {t('landing.socialProof.rating')}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it Works ── */}
      <section id="how-it-works" className="bg-paper-2 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-12">
            {t('landing.howItWorks')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {STEPS.map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
                  {t('taskDetail.stepPrefix', { number: step.num })}
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2">{t(step.titleKey)}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{t(step.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Tasks ── */}
      <section id="tasks" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-ink">{t('landing.featuredTasks')}</h2>
            <Link to="/register" className="text-sm font-medium text-accent hover:text-accent-dark transition-colors flex items-center gap-1">
              {t('landing.viewAllTasks')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FEATURED_TASKS.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      </section>

      {/* ── As Seen On ── */}
      <section className="bg-paper-2 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-wider text-ink-faint font-medium mb-6">
            {t('landing.asSeenOn')} {t('landing.asSeenOnNote')}
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {PRESS.map((name) => (
              <span key={name} className="text-lg font-semibold text-ink-faint/50">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">{t('landing.trustedBy')}</h2>
          <p className="text-ink-soft mb-8 max-w-md mx-auto">{t('landing.heroSubtitle')}</p>
          <Link to="/register">
            <Button size="lg" className="gap-2">
              {t('landing.getStarted')}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-ink/10 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-faint">{t('app.copyright')}</p>
          <nav className="flex gap-6 text-xs text-ink-faint">
            <Link to="/" className="hover:text-accent transition-colors">{t('footer.home')}</Link>
            <Link to="/register" className="hover:text-accent transition-colors">{t('footer.tasks')}</Link>
            <span className="hover:text-accent transition-colors cursor-pointer">{t('footer.terms')}</span>
            <span className="hover:text-accent transition-colors cursor-pointer">{t('footer.privacy')}</span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
