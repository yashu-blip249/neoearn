import { prisma } from '../_lib/prisma.js';
import { requireAdmin } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const admin = requireAdmin(req, res);
  if (!admin) return;

  const [totalUsers, totalPaid, pendingWithdrawals, pendingSubmissions, recentTransactions] = await Promise.all([
    prisma.user.count(),
    prisma.withdrawal.aggregate({ where: { status: 'paid' }, _sum: { amount: true } }),
    prisma.withdrawal.count({ where: { status: 'pending' } }),
    prisma.submission.count({ where: { status: 'pending' } }),
    prisma.transaction.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: { user: { select: { name: true, phone: true } } },
    }),
  ]);

  return res.status(200).json({
    totalUsers,
    totalPaid: totalPaid._sum.amount || 0,
    pendingWithdrawals,
    pendingSubmissions,
    recentTransactions,
  });
}
