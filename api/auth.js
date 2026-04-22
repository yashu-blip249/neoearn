import { prisma } from './_lib/prisma.js';
import { signToken, requireAuth } from './_lib/auth.js';
import { generateOtp, generateReferralCode, isValidPhone, handleCors } from './_lib/helpers.js';
import { sendWhatsAppOtp } from './_lib/whatsapp.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;

  const action = req.query.action || req.body?.action;

  // ── Send OTP ──
  if (action === 'send-otp' && req.method === 'POST') {
    const { phone } = req.body;
    if (!isValidPhone(phone)) return res.status(400).json({ error: 'Invalid phone number' });

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.otp.updateMany({ where: { phone, used: false }, data: { used: true } });
    await prisma.otp.create({ data: { phone, code, expiresAt } });

    // Try sending via WhatsApp first
    const whatsappSent = await sendWhatsAppOtp(phone, code);

    if (whatsappSent) {
      // OTP sent via WhatsApp — don't show it on screen
      return res.status(200).json({
        success: true,
        message: 'OTP sent to your WhatsApp',
        channel: 'whatsapp',
      });
    }

    // Fallback: show OTP on screen (demo mode)
    return res.status(200).json({
      success: true,
      message: 'OTP generated',
      channel: 'demo',
      demo_otp: code,
    });
  }

  // ── Verify OTP ──
  if (action === 'verify-otp' && req.method === 'POST') {
    const { phone, code } = req.body;
    if (!isValidPhone(phone) || !code || code.length !== 6) {
      return res.status(400).json({ error: 'Invalid phone or OTP' });
    }

    const otp = await prisma.otp.findFirst({
      where: { phone, code, used: false, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
    });
    if (!otp) return res.status(400).json({ error: 'Invalid or expired OTP' });

    await prisma.otp.update({ where: { id: otp.id }, data: { used: true } });

    const user = await prisma.user.findUnique({ where: { phone } });
    if (user) {
      if (user.isBanned) return res.status(403).json({ error: 'Account is banned' });
      const token = signToken(user);
      return res.status(200).json({ success: true, token, user: formatUser(user), isNewUser: false });
    }
    return res.status(200).json({ success: true, isNewUser: true, phone });
  }

  // ── Register ──
  if (action === 'register' && req.method === 'POST') {
    const { name, phone, referralCode } = req.body;
    if (!name || name.length < 2) return res.status(400).json({ error: 'Name must be at least 2 characters' });
    if (!isValidPhone(phone)) return res.status(400).json({ error: 'Invalid phone number' });

    const existing = await prisma.user.findUnique({ where: { phone } });
    if (existing) return res.status(400).json({ error: 'Phone already registered' });

    let newCode = generateReferralCode();
    while (await prisma.user.findUnique({ where: { referralCode: newCode } })) {
      newCode = generateReferralCode();
    }

    const user = await prisma.user.create({ data: { name, phone, referralCode: newCode, referredBy: referralCode || null } });

    if (referralCode) {
      const referrer = await prisma.user.findUnique({ where: { referralCode } });
      if (referrer) {
        await prisma.referral.create({ data: { referrerId: referrer.id, referredUserId: user.id } });
      }
    }

    return res.status(201).json({ success: true, token: signToken(user), user: formatUser(user) });
  }

  // ── Get current user ──
  if (action === 'me' && req.method === 'GET') {
    const authUser = requireAuth(req, res);
    if (!authUser) return;
    const user = await prisma.user.findUnique({ where: { id: authUser.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.status(200).json(formatUser(user));
  }

  return res.status(400).json({ error: 'Unknown action' });
}

function formatUser(u) {
  return { id: u.id, name: u.name, phone: u.phone, isAdmin: u.isAdmin, referralCode: u.referralCode, level: u.level, levelName: u.levelName, xp: u.xp, createdAt: u.createdAt };
}
