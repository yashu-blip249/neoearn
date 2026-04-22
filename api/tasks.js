import { prisma } from './_lib/prisma.js';
import { handleCors } from './_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const { id, category, search, active } = req.query;

  // GET single task by ID
  if (req.method === 'GET' && id) {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    return res.status(200).json(task);
  }

  // GET list tasks
  if (req.method === 'GET') {
    const where = {};
    if (active !== 'all') where.active = true;
    if (category && category !== 'all') where.category = category;
    if (search) where.title = { contains: search, mode: 'insensitive' };

    const tasks = await prisma.task.findMany({ where, orderBy: { createdAt: 'desc' } });
    return res.status(200).json(tasks);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
