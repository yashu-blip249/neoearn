import { prisma } from '../_lib/prisma.js';
import { requireAuth } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const user = requireAuth(req, res);
  if (!user) return;

  const { type, limit = '50', offset = '0' } = req.query;

  const where = { userId: user.id };
  if (type && type !== 'all') {
    if (type === 'earned') where.type = 'task_approved';
    else if (type === 'withdrawn') where.type = { startsWith: 'withdrawal_' };
    else if (type === 'bonuses') where.type = { in: ['referral_bonus', 'admin_adjustment'] };
  }

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    take: parseInt(limit),
    skip: parseInt(offset),
  });

  return res.status(200).json(transactions);
}
