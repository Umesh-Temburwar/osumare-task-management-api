import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

function getDemoUsers() {
  return [
    { username: env.demoAdminUsername, password: env.demoAdminPassword, role: 'admin' },
    { username: env.demoViewerUsername, password: env.demoViewerPassword, role: 'viewer' },
  ];
}

export function login(req, res, next) {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
    return next(new ApiError(400, 'VALIDATION_ERROR', 'Username and password are required'));
  }

  const user = getDemoUsers().find(
    (u) => u.username === username.trim() && u.password === password
  );

  if (!user) {
    return next(new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid username or password'));
  }

  const token = jwt.sign(
    { username: user.username, role: user.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  return res.status(200).json({
    success: true,
    data: {
      token,
      user: {
        username: user.username,
        role: user.role,
      },
    },
  });
}
