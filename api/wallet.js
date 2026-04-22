import { prisma } from './_lib/prisma.js';
import { requireAuth } from './_lib/auth.js';
import { isValidUpi, handleCors } from './_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const user = requireAuth(req, res);
  if (!user) return;

  const action = req.query.action;

  // ── Balance ──
  if (action === 'balance' && req.method === 'GET') {
    const txs = await prisma.transaction.findMany({ where: { userId: user.id } });
    let total = 0, pending = 0, withdrawn = 0;
    for (const tx of txs) {
      if (tx.amount > 0) total += tx.amount;
      if (tx.type === 'withdrawal_held') pending += Math.abs(tx.amount);
      if (tx.type === 'withdrawal_paid') withdrawn += Math.abs(tx.amount);
    }
    return res.status(200).json({ total, available: total - withdrawn - pending, pending, withdrawn });
  }

  // ── Transactions ──
  if (action === 'transactions' && req.method === 'GET') {
    const { type, limit = '50', offset = '0' } = req.query;
    const where = { userId: user.id };
    if (type === 'earned') where.type = 'task_approved';
    else if (type === 'withdrawn') where.type = { startsWith: 'withdrawal_' };
    else if (type === 'bonuses') where.type = { in: ['referral_bonus', 'admin_adjustment'] };

    const txs = await prisma.transaction.findMany({ where, orderBy: { createdAt: 'desc' }, take: parseInt(limit), skip: parseInt(offset) });
    return res.status(200).json(txs);
  }

  // ── Submissions list ──
  if (action === 'submissions' && req.method === 'GET') {
    const subs = await prisma.submission.findMany({
      where: { userId: user.id },
      include: { task: { select: { title: true, category: true, reward: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return res.status(200).json(subs);
  }

  // ── Create submission ──
  if (action === 'submissions' && req.method === 'POST') {
    const { taskId, note, proofUrl } = req.body;
    if (!taskId) return res.status(400).json({ error: 'Task ID required' });
    const task = await prisma.task.findUnique({ where: { id: taskId } });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    const existing = await prisma.submission.findFirst({ where: { userId: user.id, taskId, status: 'pending' } });
    if (existing) return res.status(400).json({ error: 'Already have pending submission' });

    const sub = await prisma.submission.create({
      data: { userId: user.id, taskId, note: note || '', proofUrl: proofUrl || null },
      include: { task: { select: { title: true, category: true, reward: true } } },
    });
    return res.status(201).json(sub);
  }

  // ── Withdrawals list ──
  if (action === 'withdrawals' && req.method === 'GET') {
    const wds = await prisma.withdrawal.findMany({ where: { userId: user.id }, orderBy: { requestedAt: 'desc' } });
    return res.status(200).json(wds);
  }

  // ── Create withdrawal ──
  if (action === 'withdrawals' && req.method === 'POST') {
    const { amount, upi } = req.body;
    if (!amount || amount < 100) return res.status(400).json({ error: 'Minimum ₹100' });
    if (!isValidUpi(upi)) return res.status(400).json({ error: 'Invalid UPI ID' });

    const txs = await prisma.transaction.findMany({ where: { userId: user.id } });
    let total = 0, withdrawn = 0, pending = 0;
    for (const tx of txs) {
      if (tx.amount > 0) total += tx.amount;
      if (tx.type === 'withdrawal_paid') withdrawn += Math.abs(tx.amount);
      if (tx.type === 'withdrawal_held') pending += Math.abs(tx.amount);
    }
    if (amount > total - withdrawn - pending) return res.status(400).json({ error: 'Insufficient balance' });

    const [wd] = await prisma.$transaction([
      prisma.withdrawal.create({ data: { userId: user.id, amount, upi } }),
      prisma.transaction.create({ data: { userId: user.id, type: 'withdrawal_held', amount: -amount, description: `Withdrawal to ${upi}` } }),
    ]);
    return res.status(201).json(wd);
  }

  // ── Referrals ���─
  if (action === 'referrals' && req.method === 'GET') {
    const refs = await prisma.referral.findMany({
      where: { referrerId: user.id },
      include: { referredUser: { select: { name: true, phone: true, createdAt: true } } },
      orderBy: { createdAt: 'desc' },
    });
    const enriched = await Promise.all(refs.map(async (ref) => {
      const count = await prisma.submission.count({ where: { userId: ref.referredUserId, status: 'approved' } });
      return { id: ref.id, name: ref.referredUser.name, phone: ref.referredUser.phone, tasksCompleted: count, status: ref.status, bonusPaid: ref.bonusPaid, createdAt: ref.createdAt };
    }));
    const totalEarned = enriched.filter((r) => r.bonusPaid).length * 50;
    return res.status(200).json({ referrals: enriched, totalEarned });
  }

  return res.status(400).json({ error: 'Unknown action' });
}
