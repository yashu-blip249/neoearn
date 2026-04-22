import { prisma } from '../_lib/prisma.js';
import { requireAdmin } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const admin = requireAdmin(req, res);
  if (!admin) return;

  // GET: list all tasks
  if (req.method === 'GET') {
    const tasks = await prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
    return res.status(200).json(tasks);
  }

  // POST: create task
  if (req.method === 'POST') {
    const { title, description, category, reward, duration, difficulty, instructions } = req.body;
    if (!title || !category || !reward) {
      return res.status(400).json({ error: 'Title, category, and reward are required' });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description: description || '',
        category,
        reward: parseInt(reward),
        duration: parseInt(duration) || 10,
        difficulty: difficulty || 'easy',
        instructions: instructions || [],
      },
    });
    return res.status(201).json(task);
  }

  // PUT: update task
  if (req.method === 'PUT') {
    const { id, ...data } = req.body;
    if (!id) return res.status(400).json({ error: 'Task ID required' });
    if (data.reward) data.reward = parseInt(data.reward);
    if (data.duration) data.duration = parseInt(data.duration);

    const task = await prisma.task.update({ where: { id }, data });
    return res.status(200).json(task);
  }

  // DELETE: delete task
  if (req.method === 'DELETE') {
    const { id } = req.body;
    if (!id) return res.status(400).json({ error: 'Task ID required' });
    await prisma.task.delete({ where: { id } });
    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
