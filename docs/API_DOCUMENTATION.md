# API Documentation

**Base URL:** `http://localhost:3000`

## Authentication
Write endpoints (`POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`) require a Bearer JWT token with `admin` role.
- **POST `/auth/login`**
  - Body: `{ "username": "admin", "password": "admin123" }`
  - `200 OK`: `{ "success": true, "data": { "token": "<jwt>", "user": { "username": "admin", "role": "admin" } } }`
  - `401 Unauthorized`: Invalid credentials

## Endpoints

### `GET /health`
- `200 OK`: `{ "success": true, "status": "ok", "timestamp": "..." }`

### `GET /tasks`
Query parameters (all optional):
- `status`: `pending` | `in-progress` | `completed`
- `priority`: `low` | `medium` | `high`
- `search`: case-insensitive substring match on `title` and `description`
- `sortBy`: `title` | `status` | `priority` | `createdAt` | `updatedAt`
- `order`: `asc` (default) | `desc`
- `page`: positive integer (`>= 1`)
- `limit`: positive integer (`1` to `100`, default `10` when `page` is provided)

### `GET /tasks/:id`
- `200 OK`: `{ "success": true, "data": { ...task } }`
- `400 Bad Request`: Invalid UUID
- `404 Not Found`: Task not found

### `POST /tasks` (Admin)
- Body: `{ "title": "string", "description": "string", "status": "pending", "priority": "medium" }`
- `201 Created`: `{ "success": true, "data": { ...task } }`

### `PUT /tasks/:id` (Admin)
- Replaces `title`, `description`, `status`, `priority`; preserves `id` and `createdAt`; updates `updatedAt`.
- `200 OK`: `{ "success": true, "data": { ...task } }`

### `DELETE /tasks/:id` (Admin)
- `204 No Content` (empty body) or `404 Not Found`

## Windows PowerShell `curl.exe` Examples
```powershell
curl.exe -s http://localhost:3000/health
curl.exe -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```
