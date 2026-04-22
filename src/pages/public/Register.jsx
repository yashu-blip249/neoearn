import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, UserIcon } from 'lucide-react';
import { z } from 'zod';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../hooks/useToast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const nameSchema = z.string().min(2, 'invalidName');
const phoneSchema = z.string().regex(/^[6-9]\d{9}$/, 'invalidPhone');
const otpSchema = z.string().regex(/^\d{6}$/, 'invalidOtp');

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { otpSent, demoOtp, otpChannel, sendOtp, register, resetOtp } = useAuthStore();
  const { addToast } = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [referral, setReferral] = useState('');
  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  async function handleSendOtp(e) {
    e.preventDefault();
    const errs = {};
    if (!nameSchema.safeParse(name).success) errs.name = t('auth.invalidName');
    if (!phoneSchema.safeParse(phone).success) errs.phone = t('auth.invalidPhone');
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    await sendOtp(phone);
    setLoading(false);
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    if (!otpSchema.safeParse(otp).success) {
      setErrors({ otp: t('auth.invalidOtp') });
      return;
    }
    setLoading(true);
    const res = await register(name, phone, referral || null);
    setLoading(false);

    if (res.success) {
      addToast('Account created!', 'success');
      navigate('/dashboard');
    } else {
      setErrors({ otp: res.error || 'Registration failed' });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <h1 className="text-2xl font-bold text-ink">{t('auth.registerTitle')}</h1>
          <p className="text-sm text-ink-soft mt-1">{t('auth.registerSubtitle')}</p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
            <Input
              label={t('auth.nameLabel')}
              type="text"
              placeholder={t('auth.namePlaceholder')}
              icon={UserIcon}
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
            />
            <Input
              label={t('auth.phoneLabel')}
              type="tel"
              placeholder={t('auth.phonePlaceholder')}
              icon={Phone}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              error={errors.phone}
              maxLength={10}
            />
            <Input
              label={t('auth.referralLabel')}
              type="text"
              placeholder={t('auth.referralPlaceholder')}
              value={referral}
              onChange={(e) => setReferral(e.target.value.toUpperCase())}
            />
            <div className="text-xs text-ink-faint bg-paper-2 rounded-lg px-3 py-2">
              {t('auth.demoHint')}
            </div>
            <Button type="submit" fullWidth loading={loading}>
              {t('auth.sendOtp')}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
            <p className="text-sm text-ink-soft text-center">
              {t('auth.otpSubtitle', { phone: `+91 ${phone}` })}
            </p>
            <Input
              label={t('auth.otpTitle')}
              type="text"
              inputMode="numeric"
              placeholder={t('auth.otpPlaceholder')}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              error={errors.otp}
              maxLength={6}
              className="text-center tracking-[0.3em] text-lg font-semibold"
            />
            {otpChannel === 'whatsapp' ? (
              <div className="text-xs text-accent bg-accent-soft rounded-lg px-3 py-2 text-center">
                ✅ OTP sent to your WhatsApp — check your messages
              </div>
            ) : demoOtp ? (
              <div className="text-xs text-accent bg-accent-soft rounded-lg px-3 py-2 text-center">
                Demo OTP: <span className="font-mono font-bold tracking-wider">{demoOtp}</span>
              </div>
            ) : (
              <div className="text-xs text-ink-faint bg-paper-2 rounded-lg px-3 py-2">
                {t('auth.demoHint')}
              </div>
            )}
            <Button type="submit" fullWidth loading={loading}>
              {t('auth.verifyOtp')}
            </Button>
            <button
              type="button"
              onClick={() => { resetOtp(); setOtp(''); setErrors({}); }}
              className="text-sm text-accent hover:text-accent-dark text-center cursor-pointer"
            >
              {t('auth.resendOtp')}
            </button>
          </form>
        )}

        <p className="text-sm text-ink-faint text-center mt-6">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="text-accent font-medium hover:text-accent-dark">
            {t('auth.login')}
          </Link>
        </p>
      </div>
    </div>
  );
}
