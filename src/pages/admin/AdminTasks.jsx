import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import DataTable from '../../components/admin/DataTable';
import { useToast } from '../../hooks/useToast';
import { TASKS, TASK_CATEGORIES } from '../../lib/mockData';
import { formatCurrency } from '../../lib/formatters';

export default function AdminTasks() {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [tasks, setTasks] = useState(TASKS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'app_install', reward: '', duration: '', instructions: '' });

  function openAdd() {
    setEditing(null);
    setForm({ title: '', category: 'app_install', reward: '', duration: '', instructions: '' });
    setModalOpen(true);
  }

  function openEdit(task) {
    setEditing(task);
    setForm({
      title: task.title,
      category: task.category,
      reward: String(task.reward),
      duration: String(task.duration),
      instructions: task.instructions.join('\n'),
    });
    setModalOpen(true);
  }

  function handleSave() {
    if (!form.title || !form.reward) return;
    const instrArr = form.instructions.split('\n').filter(Boolean);
    if (editing) {
      setTasks((prev) => prev.map((tk) =>
        tk.id === editing.id
          ? { ...tk, title: form.title, category: form.category, reward: Number(form.reward), duration: Number(form.duration), instructions: instrArr }
          : tk
      ));
      addToast('Task updated', 'success');
    } else {
      const newTask = {
        id: `t-${Date.now()}`,
        title: form.title,
        category: form.category,
        reward: Number(form.reward),
        duration: Number(form.duration),
        difficulty: 'easy',
        active: true,
        instructions: instrArr,
      };
      setTasks((prev) => [newTask, ...prev]);
      addToast('Task created', 'success');
    }
    setModalOpen(false);
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((tk) => tk.id !== id));
    addToast('Task deleted', 'info');
  }

  const columns = [
    { key: 'title', label: t('admin.tasks.taskTitle'), render: (_, row) => (
      <span className="font-medium">{row.title}</span>
    )},
    { key: 'category', label: t('admin.tasks.taskCategory'), render: (_, row) => {
      const cat = TASK_CATEGORIES[row.category];
      return <Badge variant="default">{cat?.emoji} {cat?.label}</Badge>;
    }},
    { key: 'reward', label: t('admin.tasks.taskReward'), render: (_, row) => (
      <span className="font-semibold text-accent tabular-nums">{formatCurrency(row.reward)}</span>
    )},
    { key: 'duration', label: t('admin.tasks.taskDuration'), render: (_, row) => `${row.duration} min` },
    { key: 'active', label: t('admin.tasks.taskActive'), render: (_, row) => (
      <Badge variant={row.active ? 'success' : 'default'}>{row.active ? 'Active' : 'Inactive'}</Badge>
    )},
    { key: 'actions', label: '', render: (_, row) => (
      <div className="flex gap-1">
        <button onClick={() => openEdit(row)} className="p-1.5 hover:bg-paper-2 rounded-lg text-ink-faint hover:text-accent cursor-pointer">
          <Pencil className="w-4 h-4" />
        </button>
        <button onClick={() => handleDelete(row.id)} className="p-1.5 hover:bg-danger-soft rounded-lg text-ink-faint hover:text-danger cursor-pointer">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )},
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-ink">{t('admin.tasks.title')}</h1>
        <Button size="sm" onClick={openAdd}>
          <Plus className="w-4 h-4" /> {t('admin.tasks.addTask')}
        </Button>
      </div>

      <DataTable columns={columns} data={tasks} />

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? t('admin.tasks.editTask') : t('admin.tasks.addTask')}>
        <div className="flex flex-col gap-3">
          <Input
            label={t('admin.tasks.taskTitle')}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink-soft">{t('admin.tasks.taskCategory')}</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full bg-paper border-[1.5px] border-ink/20 rounded-lg px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-accent"
            >
              {Object.entries(TASK_CATEGORIES).map(([key, cat]) => (
                <option key={key} value={key}>{cat.emoji} {cat.label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label={t('admin.tasks.taskReward')}
              type="number"
              value={form.reward}
              onChange={(e) => setForm({ ...form, reward: e.target.value })}
            />
            <Input
              label={t('admin.tasks.taskDuration')}
              type="number"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink-soft">{t('admin.tasks.taskInstructions')}</label>
            <textarea
              value={form.instructions}
              onChange={(e) => setForm({ ...form, instructions: e.target.value })}
              placeholder="One instruction per line"
              className="w-full bg-paper border-[1.5px] border-ink/20 rounded-lg px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent resize-none h-24"
            />
          </div>
          <div className="flex gap-3 mt-2">
            <Button variant="secondary" fullWidth onClick={() => setModalOpen(false)}>
              {t('admin.tasks.cancel')}
            </Button>
            <Button fullWidth onClick={handleSave}>
              {t('admin.tasks.save')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
