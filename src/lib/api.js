// API client for talking to the backend
// In development: calls /api/* (same origin, Vercel dev)
// In production: calls /api/* (Vercel serverless functions)

const BASE = '/api';

function getToken() {
  try {
    const auth = localStorage.getItem('neoearn-auth');
    if (auth) {
      const parsed = JSON.parse(auth);
      return parsed.token;
    }
  } catch {}
  return null;
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

// ── Auth ──
export const api = {
  auth: {
    sendOtp: (phone) => request('/auth/send-otp', { method: 'POST', body: JSON.stringify({ phone }) }),
    verifyOtp: (phone, code) => request('/auth/verify-otp', { method: 'POST', body: JSON.stringify({ phone, code }) }),
    register: (name, phone, referralCode) => request('/auth/register', { method: 'POST', body: JSON.stringify({ name, phone, referralCode }) }),
    me: () => request('/auth/me'),
  },

  // ── Tasks ──
  tasks: {
    list: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/tasks${query ? `?${query}` : ''}`);
    },
    get: (id) => request(`/tasks/${id}`),
  },

  // ── Submissions ──
  submissions: {
    list: () => request('/submissions'),
    create: (taskId, note, proofUrl) => request('/submissions', { method: 'POST', body: JSON.stringify({ taskId, note, proofUrl }) }),
  },

  // ── Wallet ──
  wallet: {
    balance: () => request('/wallet/balance'),
    transactions: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/wallet/transactions${query ? `?${query}` : ''}`);
    },
  },

  // ── Withdrawals ──
  withdrawals: {
    list: () => request('/withdrawals'),
    create: (amount, upi) => request('/withdrawals', { method: 'POST', body: JSON.stringify({ amount, upi }) }),
  },

  // ── Referrals ──
  referrals: {
    list: () => request('/referrals'),
  },

  // ── Admin ──
  admin: {
    dashboard: () => request('/admin/dashboard'),
    tasks: {
      list: () => request('/admin/tasks'),
      create: (data) => request('/admin/tasks', { method: 'POST', body: JSON.stringify(data) }),
      update: (data) => request('/admin/tasks', { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => request('/admin/tasks', { method: 'DELETE', body: JSON.stringify({ id }) }),
    },
    submissions: {
      list: (status) => request(`/admin/submissions${status ? `?status=${status}` : ''}`),
      action: (id, action) => request('/admin/submissions', { method: 'PATCH', body: JSON.stringify({ id, action }) }),
    },
    withdrawals: {
      list: (status) => request(`/admin/withdrawals${status ? `?status=${status}` : ''}`),
      action: (id, action) => request('/admin/withdrawals', { method: 'PATCH', body: JSON.stringify({ id, action }) }),
    },
    users: {
      list: (search) => request(`/admin/users${search ? `?search=${search}` : ''}`),
      action: (id, action, extra = {}) => request('/admin/users', { method: 'PATCH', body: JSON.stringify({ id, action, ...extra }) }),
    },
  },
};
