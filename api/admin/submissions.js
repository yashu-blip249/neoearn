import { prisma } from '../_lib/prisma.js';
import { requireAdmin } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const admin = requireAdmin(req, res);
  if (!admin) return;

  // GET: list submissions
  if (req.method === 'GET') {
    const { status } = req.query;
    const where = status && status !== 'all' ? { status } : {};

    const submissions = await prisma.submission.findMany({
      where,
      include: {
        user: { select: { name: true, phone: true } },
        task: { select: { title: true, category: true, reward: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.status(200).json(submissions);
  }

  // PATCH: approve or reject
  if (req.method === 'PATCH') {
    const { id, action } = req.body; // action: 'approved' or 'rejected'
    if (!id || !['approved', 'rejected'].includes(action)) {
      return res.status(400).json({ error: 'Invalid submission ID or action' });
    }

    const submission = await prisma.submission.findUnique({
      where: { id },
      include: { task: true },
    });
    if (!submission) return res.status(404).json({ error: 'Submission not found' });

    // Update submission status
    await prisma.submission.update({ where: { id }, data: { status: action } });

    // If approved, create a credit transaction
    if (action === 'approved') {
      await prisma.transaction.create({
        data: {
          userId: submission.userId,
          type: 'task_approved',
          amount: submission.task.reward,
          description: submission.task.title,
        },
      });

      // Check referral bonus: if user has 2+ approved submissions, pay referrer
      const approvedCount = await prisma.submission.count({
        where: { userId: submission.userId, status: 'approved' },
      });

      if (approvedCount >= 2) {
        const referral = await prisma.referral.findFirst({
          where: { referredUserId: submission.userId, bonusPaid: false },
        });
        if (referral) {
          await prisma.$transaction([
            prisma.referral.update({
              where: { id: referral.id },
              data: { status: 'completed', bonusPaid: true },
            }),
            prisma.transaction.create({
              data: {
                userId: referral.referrerId,
                type: 'referral_bonus',
                amount: 50,
                description: `Referral bonus — user completed 2 tasks`,
              },
            }),
          ]);
        }
      }
    }

    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
