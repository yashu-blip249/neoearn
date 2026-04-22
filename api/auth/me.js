import { prisma } from '../_lib/prisma.js';
import { requireAuth } from '../_lib/auth.js';
import { handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const authUser = requireAuth(req, res);
  if (!authUser) return;

  const user = await prisma.user.findUnique({ where: { id: authUser.id } });
  if (!user) return res.status(404).json({ error: 'User not found' });

  return res.status(200).json({
    id: user.id,
    name: user.name,
    phone: user.phone,
    isAdmin: user.isAdmin,
    referralCode: user.referralCode,
    level: user.level,
    levelName: user.levelName,
    xp: user.xp,
    createdAt: user.createdAt,
  });
}
