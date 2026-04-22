import { prisma } from '../_lib/prisma.js';
import { requireAdmin } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const admin = requireAdmin(req, res);
  if (!admin) return;

  // GET: list/search users
  if (req.method === 'GET') {
    const { search } = req.query;
    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { phone: { contains: search } },
          ],
        }
      : {};

    const users = await prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        phone: true,
        isAdmin: true,
        isBanned: true,
        referralCode: true,
        level: true,
        levelName: true,
        xp: true,
        createdAt: true,
        _count: { select: { submissions: { where: { status: 'approved' } } } },
      },
    });

    return res.status(200).json(
      users.map((u) => ({
        ...u,
        tasksCompleted: u._count.submissions,
        _count: undefined,
      }))
    );
  }

  // PATCH: ban/unban or adjust balance
  if (req.method === 'PATCH') {
    const { id, action, amount, reason } = req.body;
    if (!id) return res.status(400).json({ error: 'User ID required' });

    if (action === 'ban') {
      await prisma.user.update({ where: { id }, data: { isBanned: true } });
      return res.status(200).json({ success: true });
    }

    if (action === 'unban') {
      await prisma.user.update({ where: { id }, data: { isBanned: false } });
      return res.status(200).json({ success: true });
    }

    if (action === 'adjust_balance') {
      if (!amount) return res.status(400).json({ error: 'Amount required' });
      await prisma.transaction.create({
        data: {
          userId: id,
          type: 'admin_adjustment',
          amount: parseInt(amount),
          description: reason || 'Admin balance adjustment',
        },
      });
      return res.status(200).json({ success: true });
    }

    return res.status(400).json({ error: 'Invalid action' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
