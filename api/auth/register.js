import { prisma } from '../_lib/prisma.js';
import { signToken } from '../_lib/auth.js';
import { generateReferralCode, isValidPhone, handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, phone, referralCode } = req.body;

  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Name must be at least 2 characters' });
  }
  if (!isValidPhone(phone)) {
    return res.status(400).json({ error: 'Invalid phone number' });
  }

  // Check if user already exists
  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) {
    return res.status(400).json({ error: 'Phone number already registered' });
  }

  // Generate unique referral code
  let newCode = generateReferralCode();
  while (await prisma.user.findUnique({ where: { referralCode: newCode } })) {
    newCode = generateReferralCode();
  }

  // Create user
  const user = await prisma.user.create({
    data: {
      name,
      phone,
      referralCode: newCode,
      referredBy: referralCode || null,
    },
  });

  // If referred by someone, create referral record
  if (referralCode) {
    const referrer = await prisma.user.findUnique({
      where: { referralCode },
    });
    if (referrer) {
      await prisma.referral.create({
        data: {
          referrerId: referrer.id,
          referredUserId: user.id,
        },
      });
    }
  }

  const token = signToken(user);

  return res.status(201).json({
    success: true,
    token,
    user: {
      id: user.id,
      name: user.name,
      phone: user.phone,
      isAdmin: user.isAdmin,
      referralCode: user.referralCode,
      level: user.level,
      levelName: user.levelName,
      xp: user.xp,
      createdAt: user.createdAt,
    },
  });
}
