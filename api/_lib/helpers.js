// Generate a 6-digit OTP
export function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// Generate referral code like NEO-XXXXXX
export function generateReferralCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'NEO-';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Validate Indian phone number (starts with 6-9, 10 digits)
export function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

// Validate UPI VPA format
export function isValidUpi(upi) {
  return /^[\w.\-]+@[\w]+$/.test(upi);
}

// CORS headers for API responses
export function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

// Handle OPTIONS preflight
export function handleCors(req, res) {
  cors(res);
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return true;
  }
  return false;
}
