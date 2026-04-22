import { prisma } from '../_lib/prisma.js';
import { signToken } from '../_lib/auth.js';
import { isValidPhone, handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { phone, code } = req.body;
  if (!isValidPhone(phone) || !code || code.length !== 6) {
    return res.status(400).json({ error: 'Invalid phone or OTP' });
  }

  // Find valid OTP
  const otp = await prisma.otp.findFirst({
    where: {
      phone,
      code,
      used: false,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (!otp) {
    return res.status(400).json({ error: 'Invalid or expired OTP' });
  }

  // Mark OTP as used
  await prisma.otp.update({
    where: { id: otp.id },
    data: { used: true },
  });

  // Find or indicate user needs registration
  const user = await prisma.user.findUnique({ where: { phone } });

  if (user) {
    if (user.isBanned) {
      return res.status(403).json({ error: 'Account is banned' });
    }
    const token = signToken(user);
    return res.status(200).json({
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
      isNewUser: false,
    });
  }

  // Phone verified but no account — tell frontend to show registration
  return res.status(200).json({
    success: true,
    isNewUser: true,
    phone,
  });
}
