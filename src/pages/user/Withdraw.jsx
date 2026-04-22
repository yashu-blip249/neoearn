import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import BalanceCard from '../../components/wallet/BalanceCard';
import { useToast } from '../../hooks/useToast';
import { TRANSACTIONS } from '../../lib/mockData';
import { formatCurrency } from '../../lib/formatters';

const upiSchema = z.string().regex(/^[\w.\-]+@[\w]+$/, 'invalidUpi');

function calcAvailable(txs) {
  let total = 0, withdrawn = 0, pending = 0;
  for (const tx of txs) {
    if (tx.amount > 0) total += tx.amount;
    if (tx.type === 'withdrawal_paid') withdrawn += Math.abs(tx.amount);
    if (tx.type === 'withdrawal_held') pending += Math.abs(tx.amount);
  }
  return total - withdrawn - pending;
}

export default function Withdraw() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const available = calcAvailable(TRANSACTIONS);

  const [amount, setAmount] = useState('');
  const [upi, setUpi] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    const numAmount = parseInt(amount, 10);
    if (!numAmount || numAmount < 100) errs.amount = t('withdraw.invalidAmount');
    else if (numAmount > available) errs.amount = t('withdraw.insufficientBalance');
    if (!upiSchema.safeParse(upi).success) errs.upi = t('withdraw.invalidUpi');
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess({ amount: numAmount, upi });
      addToast('Withdrawal submitted!', 'success');
    }, 800);
  }

  if (success) {
    return (
      <div className="p-4 lg:p-6 max-w-md mx-auto flex flex-col items-center gap-5 pt-16">
        <div className="w-16 h-16 rounded-full bg-accent-soft flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-accent" />
        </div>
        <h1 className="text-xl font-bold text-ink text-center">{t('withdraw.successTitle')}</h1>
        <p className="text-sm text-ink-soft text-center">
          {t('withdraw.successDesc', { amount: formatCurrency(success.amount), upi: success.upi })}
        </p>
        <p className="text-xs text-ink-faint text-center">{t('withdraw.successNote')}</p>
        <div className="flex gap-3 w-full">
          <Link to="/wallet" className="flex-1">
            <Button variant="secondary" fullWidth>{t('withdraw.backToWallet')}</Button>
          </Link>
          <button onClick={() => { setSuccess(null); setAmount(''); setUpi(''); }} className="flex-1">
            <Button variant="primary" fullWidth>{t('withdraw.withdrawMore')}</Button>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 max-w-md mx-auto flex flex-col gap-5">
      <Link to="/wallet" className="text-sm text-accent flex items-center gap-1 hover:text-accent-dark w-fit">
        <ArrowLeft className="w-4 h-4" /> {t('withdraw.backToWallet')}
      </Link>

      <div>
        <h1 className="text-xl font-bold text-ink">{t('withdraw.title')}</h1>
        <p className="text-sm text-ink-soft mt-1">{t('withdraw.subtitle')}</p>
      </div>

      <BalanceCard label={t('withdraw.availableBalance')} amount={available} variant="soft" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label={t('withdraw.amount')}
          type="number"
          placeholder={t('withdraw.amountPlaceholder')}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          error={errors.amount}
        />
        <p className="text-xs text-ink-faint -mt-2">{t('withdraw.minAmount')}</p>

        <Input
          label={t('withdraw.upiLabel')}
          type="text"
          placeholder={t('withdraw.upiPlaceholder')}
          value={upi}
          onChange={(e) => setUpi(e.target.value.toLowerCase())}
          error={errors.upi}
        />

        <Button type="submit" fullWidth size="lg" loading={loading}>
          {t('withdraw.withdrawButton')}
        </Button>
      </form>
    </div>
  );
}
