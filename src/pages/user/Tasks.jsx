import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import TaskCard from '../../components/tasks/TaskCard';
import TaskFilters from '../../components/tasks/TaskFilters';
import EmptyState from '../../components/ui/EmptyState';
import Skeleton from '../../components/ui/Skeleton';
import { useApi } from '../../hooks/useApi';
import { api } from '../../lib/api';

export default function Tasks() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const { data: tasks, loading } = useApi(() => api.tasks.list(), []);

  const filtered = (tasks || []).filter((task) => {
    if (filter !== 'all' && task.category !== filter) return false;
    if (search && !task.title.toLowerCase().includes(search.toLowerCase())) return false;
    return task.active;
  });

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-bold text-ink">{t('tasks.title')}</h1>
        <p className="text-sm text-ink-soft mt-1">{t('tasks.subtitle')}</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
        <input
          type="text"
          placeholder={t('tasks.searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-paper border-[1.5px] border-ink/15 rounded-lg text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
        />
      </div>

      <TaskFilters active={filter} onChange={setFilter} />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[1,2,3,4].map((i) => <Skeleton key={i} className="h-20" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <EmptyState title={t('tasks.noTasks')} description={t('tasks.noTasksDesc')} />
      )}
    </div>
  );
}
