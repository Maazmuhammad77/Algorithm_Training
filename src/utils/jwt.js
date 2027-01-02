import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { HttpError } from './httpError.js';

export function signAccessToken(user) {
  if (!env.jwt.secret) {
    throw new HttpError(500, 'JWT secret is not configured');
  }
  // Only the user id is stored in the token; role and active status are
  // always reloaded from the database by the auth middleware.
  return jwt.sign({ sub: user.id }, env.jwt.secret, { expiresIn: env.jwt.expiresIn });
}

export function verifyAccessToken(token) {
  if (!env.jwt.secret) {
    throw new HttpError(500, 'JWT secret is not configured');
  }
  try {
    return jwt.verify(token, env.jwt.secret);
  } catch {
    throw new HttpError(401, 'Invalid or expired token');
  }
}
