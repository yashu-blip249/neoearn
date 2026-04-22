import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Ban, ShieldCheck, DollarSign } from 'lucide-react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import Card from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import { useToast } from '../../hooks/useToast';
import { ADMIN_USERS } from '../../lib/mockData';
import { formatDate } from '../../lib/formatters';

export default function AdminUsers() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [users, setUsers] = useState(ADMIN_USERS);
  const [search, setSearch] = useState('');
  const [adjustModal, setAdjustModal] = useState(null);
  const [adjustAmount, setAdjustAmount] = useState('');
  const [adjustReason, setAdjustReason] = useState('');

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.phone.includes(search)
  );

  function toggleBan(id) {
    setUsers((prev) => prev.map((u) =>
      u.id === id ? { ...u, status: u.status === 'banned' ? 'active' : 'banned' } : u
    ));
    addToast('User status updated', 'info');
  }

  function handleAdjust() {
    if (!adjustAmount || !adjustModal) return;
    addToast(`Balance adjusted by ₹${adjustAmount}`, 'success');
    setAdjustModal(null);
    setAdjustAmount('');
    setAdjustReason('');
  }

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-bold text-ink">{t('admin.users.title')}</h1>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
        <input
          type="text"
          placeholder={t('admin.users.searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-paper border-[1.5px] border-ink/15 rounded-lg text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
        />
      </div>

      {/* User list */}
      <div className="flex flex-col gap-2">
        {filtered.map((user) => (
          <Card key={user.id} className="p-4">
            <div className="flex items-center gap-3">
              <Avatar name={user.name} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink">{user.name}</span>
                  <Badge variant={user.status === 'active' ? 'success' : 'danger'}>
                    {t(`admin.users.${user.status}`)}
                  </Badge>
                </div>
                <p className="text-xs text-ink-faint">+91 {user.phone}</p>
                <p className="text-xs text-ink-faint">
                  {t('admin.users.joined')}: {formatDate(user.joined)} · {user.tasks_done} tasks
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  onClick={() => setAdjustModal(user)}
                  className="p-2 hover:bg-paper-2 rounded-lg text-ink-faint hover:text-accent cursor-pointer"
                  title={t('admin.users.adjustBalance')}
                >
                  <DollarSign className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleBan(user.id)}
                  className="p-2 hover:bg-danger-soft rounded-lg text-ink-faint hover:text-danger cursor-pointer"
                  title={user.status === 'banned' ? t('admin.users.unban') : t('admin.users.ban')}
                >
                  {user.status === 'banned' ? <ShieldCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-ink-faint py-8">{t('admin.users.noUsers')}</p>
        )}
      </div>

      {/* Adjust balance modal */}
      <Modal
        isOpen={!!adjustModal}
        onClose={() => setAdjustModal(null)}
        title={`${t('admin.users.adjustBalance')} — ${adjustModal?.name}`}
      >
        <div className="flex flex-col gap-3">
          <Input
            label={t('admin.users.adjustAmount')}
            type="number"
            value={adjustAmount}
            onChange={(e) => setAdjustAmount(e.target.value)}
            placeholder="+500 or -200"
          />
          <Input
            label={t('admin.users.adjustReason')}
            value={adjustReason}
            onChange={(e) => setAdjustReason(e.target.value)}
            placeholder="Reason for adjustment"
          />
          <div className="flex gap-3 mt-2">
            <Button variant="secondary" fullWidth onClick={() => setAdjustModal(null)}>
              {t('common.cancel')}
            </Button>
            <Button fullWidth onClick={handleAdjust}>
              {t('common.confirm')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
