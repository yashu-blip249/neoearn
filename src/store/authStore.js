import { create } from 'zustand';
import { api } from '../lib/api';

// Try to restore session from localStorage
function getStoredAuth() {
  try {
    const stored = localStorage.getItem('neoearn-auth');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.user) return parsed;
    }
  } catch {
    // ignore
  }
  return { user: null, token: null, isAuthenticated: false };
}

const stored = getStoredAuth();

export const useAuthStore = create((set, get) => ({
  user: stored.user,
  token: stored.token,
  isAuthenticated: !!stored.user,
  otpSent: false,
  otpPhone: null,
  demoOtp: null, // Shown to user in demo mode
  otpChannel: null, // 'whatsapp' or 'demo'
  useBackend: true, // Set to false to use mock mode

  // Step 1: Send OTP
  sendOtp: async (phone) => {
    try {
      const res = await api.auth.sendOtp(phone);
      set({
        otpSent: true,
        otpPhone: phone,
        demoOtp: res.demo_otp || null,
        otpChannel: res.channel || 'demo',
      });
      return { success: true, channel: res.channel };
    } catch (err) {
      // Fallback to mock mode if API is unavailable
      set({ otpSent: true, otpPhone: phone, useBackend: false, otpChannel: 'demo' });
      return { success: true, channel: 'demo' };
    }
  },

  // Step 2: Verify OTP
  verifyOtp: async (otp) => {
    const { otpPhone, useBackend } = get();
    if (!otpPhone || otp.length !== 6) return { success: false, error: 'Invalid OTP' };

    // Try backend first
    if (useBackend) {
      try {
        const res = await api.auth.verifyOtp(otpPhone, otp);

        if (res.isNewUser) {
          // Phone verified but needs registration
          return { success: true, isNewUser: true, phone: otpPhone };
        }

        // Existing user — logged in
        const user = normalizeUser(res.user);
        set({ user, token: res.token, isAuthenticated: true, otpSent: false, otpPhone: null, demoOtp: null });
        localStorage.setItem('neoearn-auth', JSON.stringify({ user, token: res.token }));
        return { success: true, user };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }

    // Mock fallback (when no database is connected)
    return mockVerifyOtp(otpPhone, set);
  },

  // Register: create account then auto-login
  register: async (name, phone, referralCode) => {
    const { useBackend } = get();

    if (useBackend) {
      try {
        const res = await api.auth.register(name, phone, referralCode);
        const user = normalizeUser(res.user);
        set({ user, token: res.token, isAuthenticated: true, otpSent: false, otpPhone: null, demoOtp: null });
        localStorage.setItem('neoearn-auth', JSON.stringify({ user, token: res.token }));
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }

    // Mock fallback
    return mockRegister(name, phone, referralCode, set);
  },

  // Update user profile
  updateProfile: (updates) => {
    const { user, token } = get();
    if (!user) return;
    const updated = { ...user, ...updates };
    set({ user: updated });
    localStorage.setItem('neoearn-auth', JSON.stringify({ user: updated, token }));
  },

  // Logout
  logout: () => {
    set({ user: null, token: null, isAuthenticated: false, otpSent: false, otpPhone: null, demoOtp: null });
    localStorage.removeItem('neoearn-auth');
  },

  // Reset OTP state (go back to phone input)
  resetOtp: () => {
    set({ otpSent: false, otpPhone: null, demoOtp: null });
  },
}));

// Normalize user object from API to frontend format
function normalizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    phone: u.phone,
    is_admin: u.isAdmin,
    referral_code: u.referralCode,
    level: u.level,
    level_name: u.levelName,
    xp: u.xp,
    joined: u.createdAt?.split('T')[0] || new Date().toISOString().split('T')[0],
  };
}

// ── Mock fallback (works without database) ──
const DEMO_USERS = {
  '9999999999': { id: 'admin-1', name: 'Admin User', phone: '9999999999', is_admin: true, referral_code: 'NEO-ADMIN1', level: 4, level_name: 'Diamond', xp: 5000, joined: '2025-01-15' },
  '9876543210': { id: 'user-1', name: 'Priya Sharma', phone: '9876543210', is_admin: false, referral_code: 'NEO-PRIYA8', level: 2, level_name: 'Silver', xp: 1200, joined: '2025-06-10' },
};

function mockVerifyOtp(phone, set) {
  const user = DEMO_USERS[phone] || {
    id: `user-${Date.now()}`, name: '', phone, is_admin: false,
    referral_code: `NEO-${phone.slice(-6)}`, level: 1, level_name: 'Bronze', xp: 0,
    joined: new Date().toISOString().split('T')[0],
  };
  set({ user, isAuthenticated: true, otpSent: false, otpPhone: null });
  localStorage.setItem('neoearn-auth', JSON.stringify({ user }));
  return { success: true, user };
}

function mockRegister(name, phone, referralCode, set) {
  const user = DEMO_USERS[phone] || {
    id: `user-${Date.now()}`, name, phone, is_admin: false,
    referral_code: `NEO-${phone.slice(-6)}`, level: 1, level_name: 'Bronze', xp: 0,
    joined: new Date().toISOString().split('T')[0],
  };
  set({ user, isAuthenticated: true, otpSent: false, otpPhone: null });
  localStorage.setItem('neoearn-auth', JSON.stringify({ user }));
  return { success: true };
}
