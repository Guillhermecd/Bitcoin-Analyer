import asyncHandler from '../utils/asyncHandler.js';
import { registerUser, loginUser, getUserById } from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body || {};
  const { token, user } = await registerUser({ name, email, password });
  res.status(201).json({ success: true, token, user });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  const { token, user } = await loginUser({ email, password });
  res.json({ success: true, token, user });
});

export const me = asyncHandler(async (req, res) => {
  const user = getUserById(req.user.id);
  res.json({ success: true, user });
});
