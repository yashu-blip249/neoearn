import { prisma } from '../_lib/prisma.js';
import { requireAdmin } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const admin = requireAdmin(req, res);
  if (!admin) return;

  // GET: list withdrawals
  if (req.method === 'GET') {
    const { status } = req.query;
    const where = status && status !== 'all' ? { status } : {};

    const withdrawals = await prisma.withdrawal.findMany({
      where,
      include: { user: { select: { name: true, phone: true } } },
      orderBy: { requestedAt: 'desc' },
    });
    return res.status(200).json(withdrawals);
  }

  // PATCH: mark paid or reject
  if (req.method === 'PATCH') {
    const { id, action } = req.body; // action: 'paid' or 'rejected'
    if (!id || !['paid', 'rejected'].includes(action)) {
      return res.status(400).json({ error: 'Invalid withdrawal ID or action' });
    }

    const withdrawal = await prisma.withdrawal.findUnique({ where: { id } });
    if (!withdrawal) return res.status(404).json({ error: 'Withdrawal not found' });
    if (withdrawal.status !== 'pending') {
      return res.status(400).json({ error: 'Withdrawal is not pending' });
    }

    // Update withdrawal status
    await prisma.withdrawal.update({
      where: { id },
      data: { status: action, processedAt: new Date() },
    });

    if (action === 'paid') {
      // Create paid transaction
      await prisma.transaction.create({
        data: {
          userId: withdrawal.userId,
          type: 'withdrawal_paid',
          amount: -withdrawal.amount,
          description: `Withdrawal paid to ${withdrawal.upi}`,
        },
      });
    } else {
      // Rejected: reverse the held amount
      await prisma.transaction.create({
        data: {
          userId: withdrawal.userId,
          type: 'withdrawal_rejected',
          amount: withdrawal.amount, // positive = money returned
          description: `Withdrawal rejected — funds returned`,
        },
      });
    }

    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
