import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Clock, Tag, BarChart3, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Skeleton from '../../components/ui/Skeleton';
import ProofUploader from '../../components/tasks/ProofUploader';
import { useToast } from '../../hooks/useToast';
import { useApi } from '../../hooks/useApi';
import { api } from '../../lib/api';
import { formatCurrency } from '../../lib/formatters';
import { TASK_CATEGORIES } from '../../lib/mockData';

export default function TaskDetail() {
  const { t } = useTranslation();
  const { taskId } = useParams();
  const { addToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [showUploader, setShowUploader] = useState(false);

  const { data: task, loading } = useApi(() => api.tasks.get(taskId), [taskId]);

  if (loading) {
    return (
      <div className="p-4 lg:p-6 max-w-2xl mx-auto flex flex-col gap-5">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-3 gap-3"><Skeleton className="h-24" /><Skeleton className="h-24" /><Skeleton className="h-24" /></div>
        <Skeleton className="h-40" />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="p-4 lg:p-6 max-w-2xl mx-auto">
        <Link to="/tasks" className="text-sm text-accent flex items-center gap-1 mb-4">
          <ArrowLeft className="w-4 h-4" /> {t('taskDetail.backToTasks')}
        </Link>
        <p className="text-ink-soft">{t('common.noResults')}</p>
      </div>
    );
  }

  const cat = TASK_CATEGORIES[task.category] || {};

  async function handleSubmit({ note }) {
    try {
      await api.submissions.create(task.id, note || '');
      setSubmitted(true);
      setShowUploader(false);
      addToast('Proof submitted!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  }

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto flex flex-col gap-5">
      <Link to="/tasks" className="text-sm text-accent flex items-center gap-1 hover:text-accent-dark w-fit">
        <ArrowLeft className="w-4 h-4" /> {t('taskDetail.backToTasks')}
      </Link>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{cat.emoji}</span>
          <Badge variant="default">{cat.label}</Badge>
        </div>
        <h1 className="text-xl font-bold text-ink">{task.title}</h1>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3">
          <Tag className="w-4 h-4 text-accent mx-auto mb-1" />
          <p className="text-[10px] uppercase tracking-wider text-ink-faint">{t('taskDetail.reward')}</p>
          <p className="text-lg font-bold text-accent tabular-nums">{formatCurrency(task.reward)}</p>
        </Card>
        <Card className="text-center p-3">
          <Clock className="w-4 h-4 text-ink-faint mx-auto mb-1" />
          <p className="text-[10px] uppercase tracking-wider text-ink-faint">{t('taskDetail.duration')}</p>
          <p className="text-lg font-bold text-ink">{task.duration} min</p>
        </Card>
        <Card className="text-center p-3">
          <BarChart3 className="w-4 h-4 text-ink-faint mx-auto mb-1" />
          <p className="text-[10px] uppercase tracking-wider text-ink-faint">{t('taskDetail.difficulty')}</p>
          <p className="text-lg font-bold text-ink capitalize">{t(`taskDetail.${task.difficulty}`)}</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-sm font-semibold text-ink mb-3">{t('taskDetail.instructions')}</h2>
        <ol className="flex flex-col gap-2.5">
          {(task.instructions || []).map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-ink-soft">
              <span className="w-6 h-6 rounded-full bg-accent-soft text-accent-darker text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </Card>

      {submitted ? (
        <Card variant="accent" className="text-center py-6">
          <CheckCircle className="w-10 h-10 text-accent mx-auto mb-3" />
          <h3 className="text-base font-semibold text-accent-darker">{t('taskDetail.submissionPending')}</h3>
          <p className="text-sm text-accent-darker/70 mt-1">{t('taskDetail.submissionPendingDesc')}</p>
        </Card>
      ) : showUploader ? (
        <Card>
          <h2 className="text-sm font-semibold text-ink mb-3">{t('taskDetail.proofTitle')}</h2>
          <p className="text-xs text-ink-faint mb-4">{t('taskDetail.proofDesc')}</p>
          <ProofUploader onSubmit={handleSubmit} />
        </Card>
      ) : (
        <Button onClick={() => setShowUploader(true)} fullWidth size="lg">
          {t('taskDetail.submitProof')}
        </Button>
      )}
    </div>
  );
}
