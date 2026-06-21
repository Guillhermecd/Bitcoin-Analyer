import jwt from 'jsonwebtoken';

import { JWT_SECRET } from '../services/authService.js';

/** Exige um JWT válido no header Authorization: Bearer <token>; popula req.user. */
const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ success: false, error: 'Token de acesso não informado' });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Token inválido ou expirado' });
  }
};

export default authMiddleware;
