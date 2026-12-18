import jwt from 'jsonwebtoken';

export function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({
      code: 'UNAUTHORIZED',
      message: 'Admin authentication required.',
    });
  }

  try {
    const secret = process.env.JWT_SECRET || 'scholar-motive-local-dev-secret-2026';
    const decoded = jwt.verify(token, secret);
    if (decoded.role !== 'admin') {
      return res.status(403).json({
        code: 'FORBIDDEN',
        message: 'Admin privileges required.',
      });
    }
    req.adminUser = decoded;
    next();
  } catch {
    return res.status(401).json({
      code: 'INVALID_TOKEN',
      message: 'Session expired. Please sign in again.',
    });
  }
}
