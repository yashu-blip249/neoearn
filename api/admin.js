import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';
import { handleCors } from './_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const admin = requireAdmin(req, res);
  if (!admin) return;

  const action = req.query.action;

  // ── Dashboard stats ──
  if (action === 'dashboard' && req.method === 'GET') {
    const [totalUsers, totalPaid, pendingWd, pendingSub, recentTx] = await Promise.all([
      prisma.user.count(),
      prisma.withdrawal.aggregate({ where: { status: 'paid' }, _sum: { amount: true } }),
      prisma.withdrawal.count({ where: { status: 'pending' } }),
      prisma.submission.count({ where: { status: 'pending' } }),
      prisma.transaction.findMany({ orderBy: { createdAt: 'desc' }, take: 10, include: { user: { select: { name: true, phone: true } } } }),
    ]);
    return res.status(200).json({ totalUsers, totalPaid: totalPaid._sum.amount || 0, pendingWithdrawals: pendingWd, pendingSubmissions: pendingSub, recentTransactions: recentTx });
  }

  // ── Tasks CRUD ──
  if (action === 'tasks') {
    if (req.method === 'GET') {
      return res.status(200).json(await prisma.task.findMany({ orderBy: { createdAt: 'desc' } }));
    }
    if (req.method === 'POST') {
      const { title, description, category, reward, duration, difficulty, instructions } = req.body;
      if (!title || !category || !reward) return res.status(400).json({ error: 'Title, category, reward required' });
      const task = await prisma.task.create({ data: { title, description: description || '', category, reward: parseInt(reward), duration: parseInt(duration) || 10, difficulty: difficulty || 'easy', instructions: instructions || [] } });
      return res.status(201).json(task);
    }
    if (req.method === 'PUT') {
      const { id, ...data } = req.body;
      if (!id) return res.status(400).json({ error: 'Task ID required' });
      if (data.reward) data.reward = parseInt(data.reward);
      if (data.duration) data.duration = parseInt(data.duration);
      return res.status(200).json(await prisma.task.update({ where: { id }, data }));
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Task ID required' });
      await prisma.task.delete({ where: { id } });
      return res.status(200).json({ success: true });
    }
  }

  // ── Submissions ──
  if (action === 'submissions') {
    if (req.method === 'GET') {
      const { status } = req.query;
      const where = status && status !== 'all' ? { status } : {};
      return res.status(200).json(await prisma.submission.findMany({ where, include: { user: { select: { name: true, phone: true } }, task: { select: { title: true, category: true, reward: true } } }, orderBy: { createdAt: 'desc' } }));
    }
    if (req.method === 'PATCH') {
      const { id, action: act } = req.body;
      if (!id || !['approved', 'rejected'].includes(act)) return res.status(400).json({ error: 'Invalid' });
      const sub = await prisma.submission.findUnique({ where: { id }, include: { task: true } });
      if (!sub) return res.status(404).json({ error: 'Not found' });
      await prisma.submission.update({ where: { id }, data: { status: act } });

      if (act === 'approved') {
        await prisma.transaction.create({ data: { userId: sub.userId, type: 'task_approved', amount: sub.task.reward, description: sub.task.title } });
        const count = await prisma.submission.count({ where: { userId: sub.userId, status: 'approved' } });
        if (count >= 2) {
          const ref = await prisma.referral.findFirst({ where: { referredUserId: sub.userId, bonusPaid: false } });
          if (ref) {
            await prisma.$transaction([
              prisma.referral.update({ where: { id: ref.id }, data: { status: 'completed', bonusPaid: true } }),
              prisma.transaction.create({ data: { userId: ref.referrerId, type: 'referral_bonus', amount: 50, description: 'Referral bonus' } }),
            ]);
          }
        }
      }
      return res.status(200).json({ success: true });
    }
  }

  // ── Withdrawals ──
  if (action === 'withdrawals') {
    if (req.method === 'GET') {
      const { status } = req.query;
      const where = status && status !== 'all' ? { status } : {};
      return res.status(200).json(await prisma.withdrawal.findMany({ where, include: { user: { select: { name: true, phone: true } } }, orderBy: { requestedAt: 'desc' } }));
    }
    if (req.method === 'PATCH') {
      const { id, action: act } = req.body;
      if (!id || !['paid', 'rejected'].includes(act)) return res.status(400).json({ error: 'Invalid' });
      const wd = await prisma.withdrawal.findUnique({ where: { id } });
      if (!wd || wd.status !== 'pending') return res.status(400).json({ error: 'Not pending' });
      await prisma.withdrawal.update({ where: { id }, data: { status: act, processedAt: new Date() } });

      if (act === 'paid') {
        await prisma.transaction.create({ data: { userId: wd.userId, type: 'withdrawal_paid', amount: -wd.amount, description: `Paid to ${wd.upi}` } });
      } else {
        await prisma.transaction.create({ data: { userId: wd.userId, type: 'withdrawal_rejected', amount: wd.amount, description: 'Withdrawal rejected — funds returned' } });
      }
      return res.status(200).json({ success: true });
    }
  }

  // ── Users ──
  if (action === 'users') {
    if (req.method === 'GET') {
      const { search } = req.query;
      const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' } }, { phone: { contains: search } }] } : {};
      const users = await prisma.user.findMany({ where, orderBy: { createdAt: 'desc' }, select: { id: true, name: true, phone: true, isAdmin: true, isBanned: true, referralCode: true, level: true, levelName: true, xp: true, createdAt: true, _count: { select: { submissions: { where: { status: 'approved' } } } } } });
      return res.status(200).json(users.map((u) => ({ ...u, tasksCompleted: u._count.submissions, _count: undefined })));
    }
    if (req.method === 'PATCH') {
      const { id, action: act, amount, reason } = req.body;
      if (!id) return res.status(400).json({ error: 'User ID required' });
      if (act === 'ban') { await prisma.user.update({ where: { id }, data: { isBanned: true } }); return res.status(200).json({ success: true }); }
      if (act === 'unban') { await prisma.user.update({ where: { id }, data: { isBanned: false } }); return res.status(200).json({ success: true }); }
      if (act === 'adjust_balance') {
        if (!amount) return res.status(400).json({ error: 'Amount required' });
        await prisma.transaction.create({ data: { userId: id, type: 'admin_adjustment', amount: parseInt(amount), description: reason || 'Admin adjustment' } });
        return res.status(200).json({ success: true });
      }
      return res.status(400).json({ error: 'Invalid action' });
    }
  }

  return res.status(400).json({ error: 'Unknown action' });
}
