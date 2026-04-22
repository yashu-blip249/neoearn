import { prisma } from '../_lib/prisma.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  const { id } = req.query;

  if (req.method === 'GET') {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    return res.status(200).json(task);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
