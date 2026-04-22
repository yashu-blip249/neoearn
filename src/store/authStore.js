import { create } from 'zustand';

// Demo users — these are the test accounts
const DEMO_USERS = {
  '9999999999': {
    id: 'admin-1',
    name: 'Admin User',
    phone: '9999999999',
    is_admin: true,
    referral_code: 'NEO-ADMIN1',
    level: 4,
    level_name: 'Diamond',
    xp: 5000,
    joined: '2025-01-15',
  },
  '9876543210': {
    id: 'user-1',
    name: 'Priya Sharma',
    phone: '9876543210',
    is_admin: false,
    referral_code: 'NEO-PRIYA8',
    level: 2,
    level_name: 'Silver',
    xp: 1200,
    joined: '2025-06-10',
  },
};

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
  return { user: null, isAuthenticated: false };
}

const stored = getStoredAuth();

export const useAuthStore = create((set, get) => ({
  user: stored.user,
  isAuthenticated: !!stored.user,
  otpSent: false,
  otpPhone: null,

  // Step 1: Send OTP (in demo, just records the phone)
  sendOtp: (phone) => {
    set({ otpSent: true, otpPhone: phone });
  },

  // Step 2: Verify OTP (in demo, any 6-digit code works)
  verifyOtp: (otp) => {
    const { otpPhone } = get();
    if (!otpPhone || otp.length !== 6) return false;

    // Check if phone matches a demo user
    const demoUser = DEMO_USERS[otpPhone];
    if (demoUser) {
      set({ user: demoUser, isAuthenticated: true, otpSent: false, otpPhone: null });
      localStorage.setItem('neoearn-auth', JSON.stringify({ user: demoUser }));
      return true;
    }

    // For any other valid Indian phone, create a new user
    const newUser = {
      id: `user-${Date.now()}`,
      name: '',
      phone: otpPhone,
      is_admin: false,
      referral_code: `NEO-${otpPhone.slice(-6).toUpperCase()}`,
      level: 1,
      level_name: 'Bronze',
      xp: 0,
      joined: new Date().toISOString().split('T')[0],
    };
    set({ user: newUser, isAuthenticated: true, otpSent: false, otpPhone: null });
    localStorage.setItem('neoearn-auth', JSON.stringify({ user: newUser }));
    return true;
  },

  // Register: create account then auto-login
  register: (name, phone, referralCode) => {
    const demoUser = DEMO_USERS[phone];
    const user = demoUser || {
      id: `user-${Date.now()}`,
      name,
      phone,
      is_admin: false,
      referral_code: `NEO-${phone.slice(-6).toUpperCase()}`,
      level: 1,
      level_name: 'Bronze',
      xp: 0,
      joined: new Date().toISOString().split('T')[0],
      referred_by: referralCode || null,
    };
    if (demoUser) user.name = user.name || name;
    set({ user, isAuthenticated: true, otpSent: false, otpPhone: null });
    localStorage.setItem('neoearn-auth', JSON.stringify({ user }));
    return true;
  },

  // Update user profile
  updateProfile: (updates) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, ...updates };
    set({ user: updated });
    localStorage.setItem('neoearn-auth', JSON.stringify({ user: updated }));
  },

  // Logout
  logout: () => {
    set({ user: null, isAuthenticated: false, otpSent: false, otpPhone: null });
    localStorage.removeItem('neoearn-auth');
  },

  // Reset OTP state (go back to phone input)
  resetOtp: () => {
    set({ otpSent: false, otpPhone: null });
  },
}));
