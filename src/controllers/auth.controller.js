import {
  login,
  registerWithInvitation,
  serializeUser,
} from '../services/auth.service.js';

export async function registerHandler(req, res) {
  const { token, name, email, password } = req.body ?? {};
  const result = await registerWithInvitation({ token, name, email, password });

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: result,
  });
}

export async function loginHandler(req, res) {
  const { email, password } = req.body ?? {};
  const result = await login({ email, password });

  res.json({
    success: true,
    message: 'Login successful',
    data: result,
  });
}

export function meHandler(req, res) {
  res.json({
    success: true,
    message: 'Current user retrieved successfully',
    data: { user: serializeUser(req.user) },
  });
}
