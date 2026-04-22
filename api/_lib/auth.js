import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'neoearn-dev-secret-change-in-production';

// Create a JWT token for a user
export function signToken(user) {
  return jwt.sign(
    { id: user.id, phone: user.phone, isAdmin: user.isAdmin },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Verify and decode a JWT token
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

// Extract user from Authorization header
// Returns { id, phone, isAdmin } or null
export function getUser(req) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return null;
  const token = header.slice(7);
  return verifyToken(token);
}

// Middleware-style: require authentication
// Returns user payload or sends 401
export function requireAuth(req, res) {
  const user = getUser(req);
  if (!user) {
    res.status(401).json({ error: 'Not authenticated' });
    return null;
  }
  return user;
}

// Require admin role
export function requireAdmin(req, res) {
  const user = requireAuth(req, res);
  if (!user) return null;
  if (!user.isAdmin) {
    res.status(403).json({ error: 'Admin access required' });
    return null;
  }
  return user;
}
