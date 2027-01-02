import db from '../models/index.js';
import { HttpError } from '../utils/httpError.js';
import { verifyAccessToken } from '../utils/jwt.js';

/**
 * Verifies the Bearer JWT and loads the user from the database on every request.
 * Role and active status always come from the database, never from the token
 * or the frontend (docs/business-rules.md §3, docs/database-design.md §3.1).
 */
export async function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(header);

  if (!match || !match[1].trim()) {
    throw new HttpError(401, 'Authentication required');
  }

  const payload = verifyAccessToken(match[1].trim());
  const user = await db.User.findByPk(payload.sub);

  if (!user) {
    throw new HttpError(401, 'Invalid or expired token');
  }
  if (!user.isActive) {
    throw new HttpError(401, 'Account is inactive');
  }

  req.user = user;
  next();
}

/**
 * Restricts a route to the given organizational roles.
 * Must be used after authenticate.
 */
export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      throw new HttpError(401, 'Authentication required');
    }
    if (!roles.includes(req.user.role)) {
      throw new HttpError(403, 'You do not have permission to perform this action');
    }
    next();
  };
}
