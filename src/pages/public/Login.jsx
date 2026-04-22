import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone } from 'lucide-react';
import { z } from 'zod';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../hooks/useToast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const phoneSchema = z.string().regex(/^[6-9]\d{9}$/, 'invalidPhone');
const otpSchema = z.string().regex(/^\d{6}$/, 'invalidOtp');

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { otpSent, otpPhone, demoOtp, otpChannel, sendOtp, verifyOtp, resetOtp } = useAuthStore();
  const { addToast } = useToast();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSendOtp(e) {
    e.preventDefault();
    setPhoneError('');
    const result = phoneSchema.safeParse(phone);
    if (!result.success) {
      setPhoneError(t('auth.invalidPhone'));
      return;
    }
    setLoading(true);
    await sendOtp(phone);
    setLoading(false);
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    setOtpError('');
    const result = otpSchema.safeParse(otp);
    if (!result.success) {
      setOtpError(t('auth.invalidOtp'));
      return;
    }
    setLoading(true);
    const res = await verifyOtp(otp);
    setLoading(false);

    if (res.success) {
      if (res.isNewUser) {
        // Phone not registered — redirect to register
        navigate('/register');
        return;
      }
      const user = useAuthStore.getState().user;
      addToast('Welcome back!', 'success');
      navigate(user?.is_admin ? '/admin' : '/dashboard');
    } else {
      setOtpError(res.error || t('auth.invalidOtp'));
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <h1 className="text-2xl font-bold text-ink">{t('auth.loginTitle')}</h1>
          <p className="text-sm text-ink-soft mt-1">{t('auth.loginSubtitle')}</p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
            <Input
              label={t('auth.phoneLabel')}
              type="tel"
              placeholder={t('auth.phonePlaceholder')}
              icon={Phone}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              error={phoneError}
              maxLength={10}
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
              {t('auth.otpSubtitle', { phone: `+91 ${otpPhone}` })}
            </p>
            <Input
              label={t('auth.otpTitle')}
              type="text"
              inputMode="numeric"
              placeholder={t('auth.otpPlaceholder')}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              error={otpError}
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
              onClick={() => { resetOtp(); setOtp(''); setOtpError(''); }}
              className="text-sm text-accent hover:text-accent-dark text-center cursor-pointer"
            >
              {t('auth.resendOtp')}
            </button>
          </form>
        )}

        <p className="text-sm text-ink-faint text-center mt-6">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="text-accent font-medium hover:text-accent-dark">
            {t('auth.register')}
          </Link>
        </p>
      </div>
    </div>
  );
}
