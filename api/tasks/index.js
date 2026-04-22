import { prisma } from '../_lib/prisma.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  if (req.method === 'GET') {
    const { category, search, active } = req.query;

    const where = {};
    if (active !== 'all') where.active = true;
    if (category && category !== 'all') where.category = category;
    if (search) where.title = { contains: search, mode: 'insensitive' };

    const tasks = await prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json(tasks);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
