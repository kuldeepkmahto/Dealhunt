import jwt from 'jsonwebtoken';

const jwtSecret = process.env.JWT_SECRET || 'dealhunt-dev-secret';

export function signAuthToken(user) {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email
    },
    jwtSecret,
    { expiresIn: '7d' }
  );
}

export function attachUser(req, _res, next) {
  const authHeader = req.headers.authorization || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const token = req.cookies?.dealhunt_token || bearer;

  if (!token) {
    req.user = null;
    next();
    return;
  }

  try {
    req.user = jwt.verify(token, jwtSecret);
  } catch {
    req.user = null;
  }

  next();
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    res.status(401).json({ message: 'Authentication required.' });
    return;
  }
  next();
}
