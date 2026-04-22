import { prisma } from '../_lib/prisma.js';
import { requireAuth } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const user = requireAuth(req, res);
  if (!user) return;

  // GET: list user's submissions
  if (req.method === 'GET') {
    const submissions = await prisma.submission.findMany({
      where: { userId: user.id },
      include: { task: { select: { title: true, category: true, reward: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return res.status(200).json(submissions);
  }

  // POST: create new submission
  if (req.method === 'POST') {
    const { taskId, note, proofUrl } = req.body;

    if (!taskId) return res.status(400).json({ error: 'Task ID required' });

    // Check task exists
    const task = await prisma.task.findUnique({ where: { id: taskId } });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Check for duplicate pending submission
    const existing = await prisma.submission.findFirst({
      where: { userId: user.id, taskId, status: 'pending' },
    });
    if (existing) return res.status(400).json({ error: 'You already have a pending submission for this task' });

    const submission = await prisma.submission.create({
      data: {
        userId: user.id,
        taskId,
        note: note || '',
        proofUrl: proofUrl || null,
      },
      include: { task: { select: { title: true, category: true, reward: true } } },
    });

    return res.status(201).json(submission);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
