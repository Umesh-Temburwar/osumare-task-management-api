import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { resetTasks } from '../src/data/tasks.js';
import { env } from '../src/config/env.js';

describe('Authentication & Authorization', () => {
  beforeEach(() => {
    resetTasks();
  });

  it('POST /auth/login succeeds with valid credentials and fails with invalid credentials', async () => {
    const ok = await request(app)
      .post('/auth/login')
      .send({ username: env.demoAdminUsername, password: env.demoAdminPassword });
    expect(ok.status).toBe(200);
    expect(ok.body.data.token).toBeDefined();
    expect(ok.body.data.user.role).toBe('admin');

    const bad = await request(app)
      .post('/auth/login')
      .send({ username: env.demoAdminUsername, password: 'wrong' });
    expect(bad.status).toBe(401);
  });

  it('Protected endpoints return 401 without token or with invalid token', async () => {
    const noToken = await request(app)
      .post('/tasks')
      .send({ title: 'Test', description: 'Test' });
    expect(noToken.status).toBe(401);

    const badToken = await request(app)
      .post('/tasks')
      .set('Authorization', 'Bearer invalid.token.here')
      .send({ title: 'Test', description: 'Test' });
    expect(badToken.status).toBe(401);
  });

  it('Viewer role gets 403 Forbidden on write operations', async () => {
    const loginRes = await request(app)
      .post('/auth/login')
      .send({ username: env.demoViewerUsername, password: env.demoViewerPassword });
    const viewerToken = loginRes.body.data.token;

    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({ title: 'Test', description: 'Test' });
    expect(res.status).toBe(403);
  });
});
