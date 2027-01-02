import { HttpError } from './httpError.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

export function isValidEmail(value) {
  const email = normalizeEmail(value);
  return email.length > 0 && email.length <= 150 && EMAIL_PATTERN.test(email);
}

export function validateName(value) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new HttpError(400, 'Name is required');
  }
  const name = value.trim();
  if (name.length > 100) {
    throw new HttpError(400, 'Name must be at most 100 characters');
  }
  return name;
}

export function validatePassword(value) {
  if (typeof value !== 'string' || value.length === 0) {
    throw new HttpError(400, 'Password is required');
  }
  if (value.length < 8) {
    throw new HttpError(400, 'Password must be at least 8 characters long');
  }
  // bcrypt silently truncates input beyond 72 bytes.
  if (Buffer.byteLength(value, 'utf8') > 72) {
    throw new HttpError(400, 'Password must be at most 72 bytes long');
  }
  return value;
}
