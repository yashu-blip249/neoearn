import { prisma } from '../_lib/prisma.js';
import { generateOtp, isValidPhone, handleCors } from '../_lib/helpers.js';

export default async function handler(req, res) {
  if (handleCors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { phone } = req.body;
  if (!isValidPhone(phone)) {
    return res.status(400).json({ error: 'Invalid phone number' });
  }

  // Generate OTP (in production, send via SMS service like MSG91)
  const code = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  // Invalidate previous OTPs for this phone
  await prisma.otp.updateMany({
    where: { phone, used: false },
    data: { used: true },
  });

  // Store new OTP
  await prisma.otp.create({
    data: { phone, code, expiresAt },
  });

  // In demo mode, return the OTP in the response
  // In production, remove this and send via SMS
  return res.status(200).json({
    success: true,
    message: 'OTP sent successfully',
    demo_otp: code, // REMOVE IN PRODUCTION
  });
}
