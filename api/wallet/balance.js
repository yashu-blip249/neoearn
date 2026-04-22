import { prisma } from '../_lib/prisma.js';
import { requireAuth } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const user = requireAuth(req, res);
  if (!user) return;

  // Calculate balance from immutable transaction ledger
  const transactions = await prisma.transaction.findMany({
    where: { userId: user.id },
  });

  let total = 0;
  let pending = 0;
  let withdrawn = 0;

  for (const tx of transactions) {
    if (tx.amount > 0) total += tx.amount;
    if (tx.type === 'withdrawal_held') pending += Math.abs(tx.amount);
    if (tx.type === 'withdrawal_paid') withdrawn += Math.abs(tx.amount);
    if (tx.type === 'withdrawal_rejected') {
      // Rejected withdrawals release the held amount — don't count
    }
  }

  const available = total - withdrawn - pending;

  return res.status(200).json({
    total,
    available,
    pending,
    withdrawn,
  });
}
