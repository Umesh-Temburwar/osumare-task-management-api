import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-fallback-secret-change-in-env',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  demoAdminUsername: process.env.DEMO_ADMIN_USERNAME || 'admin',
  demoAdminPassword: process.env.DEMO_ADMIN_PASSWORD || 'admin123',
  demoViewerUsername: process.env.DEMO_VIEWER_USERNAME || 'viewer',
  demoViewerPassword: process.env.DEMO_VIEWER_PASSWORD || 'viewer123',
};
