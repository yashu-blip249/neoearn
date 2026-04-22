const BASE = '/api';

function getToken() {
  try {
    const auth = localStorage.getItem('neoearn-auth');
    if (auth) return JSON.parse(auth).token;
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

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export const api = {
  auth: {
    sendOtp: (phone) => request('/auth?action=send-otp', { method: 'POST', body: JSON.stringify({ phone }) }),
    verifyOtp: (phone, code) => request('/auth?action=verify-otp', { method: 'POST', body: JSON.stringify({ phone, code }) }),
    register: (name, phone, referralCode) => request('/auth?action=register', { method: 'POST', body: JSON.stringify({ name, phone, referralCode }) }),
    me: () => request('/auth?action=me'),
  },
  tasks: {
    list: (params = {}) => { const q = new URLSearchParams(params).toString(); return request(`/tasks${q ? `?${q}` : ''}`); },
    get: (id) => request(`/tasks?id=${id}`),
  },
  wallet: {
    balance: () => request('/wallet?action=balance'),
    transactions: (params = {}) => { const q = new URLSearchParams({ action: 'transactions', ...params }).toString(); return request(`/wallet?${q}`); },
  },
  submissions: {
    list: () => request('/wallet?action=submissions'),
    create: (taskId, note, proofUrl) => request('/wallet?action=submissions', { method: 'POST', body: JSON.stringify({ taskId, note, proofUrl }) }),
  },
  withdrawals: {
    list: () => request('/wallet?action=withdrawals'),
    create: (amount, upi) => request('/wallet?action=withdrawals', { method: 'POST', body: JSON.stringify({ amount, upi }) }),
  },
  referrals: {
    list: () => request('/wallet?action=referrals'),
  },
  admin: {
    dashboard: () => request('/admin?action=dashboard'),
    tasks: {
      list: () => request('/admin?action=tasks'),
      create: (data) => request('/admin?action=tasks', { method: 'POST', body: JSON.stringify(data) }),
      update: (data) => request('/admin?action=tasks', { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => request('/admin?action=tasks', { method: 'DELETE', body: JSON.stringify({ id }) }),
    },
    submissions: {
      list: (status) => request(`/admin?action=submissions${status ? `&status=${status}` : ''}`),
      action: (id, action) => request('/admin?action=submissions', { method: 'PATCH', body: JSON.stringify({ id, action }) }),
    },
    withdrawals: {
      list: (status) => request(`/admin?action=withdrawals${status ? `&status=${status}` : ''}`),
      action: (id, action) => request('/admin?action=withdrawals', { method: 'PATCH', body: JSON.stringify({ id, action }) }),
    },
    users: {
      list: (search) => request(`/admin?action=users${search ? `&search=${search}` : ''}`),
      action: (id, action, extra = {}) => request('/admin?action=users', { method: 'PATCH', body: JSON.stringify({ id, action, ...extra }) }),
    },
  },
};
