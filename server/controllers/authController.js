import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { isDatabaseConnected } from '../services/database.js';
import { signAuthToken } from '../middleware/auth.js';

const users = new Map();
const demoPasswordHash = bcrypt.hashSync('password', 10);

users.set('demo@dealhunt.local', {
  id: 'demo-user',
  name: 'Demo User',
  email: 'demo@dealhunt.local',
  passwordHash: demoPasswordHash
});

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email.toLowerCase();
    const passwordHash = await bcrypt.hash(password, 10);
    let user;

    if (isDatabaseConnected()) {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) return res.status(409).json({ message: 'Email already registered.' });
      const created = await User.create({ name, email: normalizedEmail, passwordHash });
      user = { id: created.id, name: created.name, email: created.email };
    } else {
      if (users.has(normalizedEmail)) {
        return res.status(409).json({ message: 'Email already registered.' });
      }
      user = { id: `user-${Date.now()}`, name, email: normalizedEmail, passwordHash };
      users.set(normalizedEmail, user);
    }

    setAuthCookie(res, user);
    res.status(201).json({ user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase();
    let user;

    if (isDatabaseConnected()) {
      user = await User.findOne({ email: normalizedEmail });
    } else {
      user = users.get(normalizedEmail);
    }

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    setAuthCookie(res, user);
    res.json({ user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
}

export function me(req, res) {
  res.json({ user: req.user ? sanitizeUser(req.user) : null });
}

export function logout(_req, res) {
  res.clearCookie('dealhunt_token');
  res.json({ ok: true });
}

function setAuthCookie(res, user) {
  const token = signAuthToken(sanitizeUser(user));
  res.cookie('dealhunt_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function sanitizeUser(user) {
  return {
    id: user.id || user._id?.toString(),
    name: user.name,
    email: user.email
  };
}
