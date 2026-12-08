import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { resetTasks } from '../src/data/tasks.js';
import { env } from '../src/config/env.js';

async function getAdminToken() {
  const res = await request(app)
    .post('/auth/login')
    .send({ username: env.demoAdminUsername, password: env.demoAdminPassword });
  return res.body.data.token;
}

describe('Health & Error Handling', () => {
  it('GET /health returns 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe('ok');
  });

  it('Unknown route returns 404', async () => {
    const res = await request(app).get('/unknown-route');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
  });

  it('Malformed JSON returns 400 INVALID_JSON', async () => {
    const token = await getAdminToken();
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json')
      .send('{"title": "broken"');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });
});

describe('Tasks CRUD & Query Features', () => {
  let adminToken;

  beforeEach(async () => {
    resetTasks();
    adminToken = await getAdminToken();
  });

  it('GET /tasks returns empty array when no tasks exist', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toEqual([]);
  });

  it('POST /tasks creates a task with defaults', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Learn Express', description: 'Build a REST API' });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.status).toBe('pending');
    expect(res.body.data.priority).toBe('medium');
    expect(res.body.data.createdAt).toBeDefined();
    expect(res.body.data.updatedAt).toBeDefined();
  });

  it('POST /tasks rejects missing, empty, or invalid fields and unknown properties', async () => {
    const missingTitle = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ description: 'Only description' });
    expect(missingTitle.status).toBe(400);

    const emptyDesc = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Valid', description: '   ' });
    expect(emptyDesc.status).toBe(400);

    const invalidStatus = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Valid', description: 'Valid', status: 'archived' });
    expect(invalidStatus.status).toBe(400);

    const protectedField = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Valid', description: 'Valid', id: 'custom-id' });
    expect(protectedField.status).toBe(400);
  });

  it('GET /tasks/:id returns task, 400 on invalid UUID, 404 on missing', async () => {
    const created = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Task 1', description: 'Desc 1' });

    const found = await request(app).get(`/tasks/${created.body.data.id}`);
    expect(found.status).toBe(200);
    expect(found.body.data.title).toBe('Task 1');

    const invalidId = await request(app).get('/tasks/not-a-uuid');
    expect(invalidId.status).toBe(400);

    const notFound = await request(app).get('/tasks/00000000-0000-4000-8000-000000000000');
    expect(notFound.status).toBe(404);
  });

  it('PUT /tasks/:id updates task and preserves id and createdAt', async () => {
    const created = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Old', description: 'Old desc' });

    const { id, createdAt } = created.body.data;

    const updated = await request(app)
      .put(`/tasks/${id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'New',
        description: 'New desc',
        status: 'completed',
        priority: 'high',
      });

    expect(updated.status).toBe(200);
    expect(updated.body.data.id).toBe(id);
    expect(updated.body.data.createdAt).toBe(createdAt);
    expect(updated.body.data.title).toBe('New');
    expect(updated.body.data.status).toBe('completed');
  });

  it('DELETE /tasks/:id deletes task and returns 204, 404 on missing', async () => {
    const created = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Delete me', description: 'Temp' });

    const del = await request(app)
      .delete(`/tasks/${created.body.data.id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(del.status).toBe(204);

    const after = await request(app).get(`/tasks/${created.body.data.id}`);
    expect(after.status).toBe(404);
  });

  it('Supports filtering, searching, sorting, and pagination', async () => {
    const items = [
      { title: 'Alpha', description: 'Node assignment', status: 'pending', priority: 'high' },
      { title: 'Beta', description: 'Express routes', status: 'completed', priority: 'low' },
      { title: 'Gamma', description: 'Node testing', status: 'pending', priority: 'high' },
    ];

    for (const item of items) {
      await request(app)
        .post('/tasks')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(item);
    }

    const res = await request(app).get(
      '/tasks?status=pending&priority=high&search=node&sortBy=title&order=desc&page=1&limit=1'
    );

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('Gamma');
    expect(res.body.pagination).toEqual({
      currentPage: 1,
      limit: 1,
      totalTasks: 2,
      totalPages: 2,
      hasNextPage: true,
      hasPreviousPage: false,
    });
  });

  it('Rejects invalid pagination parameters', async () => {
    const res = await request(app).get('/tasks?page=0&limit=500');
    expect(res.status).toBe(400);
  });
});
