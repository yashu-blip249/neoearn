import { prisma } from '../_lib/prisma.js';
import { requireAuth } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const user = requireAuth(req, res);
  if (!user) return;

  const referrals = await prisma.referral.findMany({
    where: { referrerId: user.id },
    include: {
      referredUser: {
        select: { name: true, phone: true, createdAt: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  // Count approved submissions for each referred user
  const enriched = await Promise.all(
    referrals.map(async (ref) => {
      const approvedCount = await prisma.submission.count({
        where: { userId: ref.referredUserId, status: 'approved' },
      });
      return {
        id: ref.id,
        name: ref.referredUser.name,
        phone: ref.referredUser.phone,
        tasksCompleted: approvedCount,
        status: ref.status,
        bonusPaid: ref.bonusPaid,
        createdAt: ref.createdAt,
      };
    })
  );

  const totalEarned = enriched.filter((r) => r.bonusPaid).length * 50;

  return res.status(200).json({ referrals: enriched, totalEarned });
}
