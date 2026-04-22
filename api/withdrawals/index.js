import { prisma } from '../_lib/prisma.js';
import { requireAuth } from '../_lib/auth.js';
import { isValidUpi, handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const user = requireAuth(req, res);
  if (!user) return;

  // GET: list user's withdrawals
  if (req.method === 'GET') {
    const withdrawals = await prisma.withdrawal.findMany({
      where: { userId: user.id },
      orderBy: { requestedAt: 'desc' },
    });
    return res.status(200).json(withdrawals);
  }

  // POST: create withdrawal request
  if (req.method === 'POST') {
    const { amount, upi } = req.body;

    if (!amount || amount < 100) {
      return res.status(400).json({ error: 'Minimum withdrawal is ₹100' });
    }
    if (!isValidUpi(upi)) {
      return res.status(400).json({ error: 'Invalid UPI ID' });
    }

    // Check available balance
    const transactions = await prisma.transaction.findMany({
      where: { userId: user.id },
    });

    let total = 0, withdrawn = 0, pending = 0;
    for (const tx of transactions) {
      if (tx.amount > 0) total += tx.amount;
      if (tx.type === 'withdrawal_paid') withdrawn += Math.abs(tx.amount);
      if (tx.type === 'withdrawal_held') pending += Math.abs(tx.amount);
    }
    const available = total - withdrawn - pending;

    if (amount > available) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Create withdrawal + hold transaction in a single transaction
    const [withdrawal] = await prisma.$transaction([
      prisma.withdrawal.create({
        data: { userId: user.id, amount, upi },
      }),
      prisma.transaction.create({
        data: {
          userId: user.id,
          type: 'withdrawal_held',
          amount: -amount,
          description: `Withdrawal to ${upi}`,
        },
      }),
    ]);

    return res.status(201).json(withdrawal);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
