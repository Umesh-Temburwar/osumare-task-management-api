# Project Report: Osumare Task Management API

## 1. Project Objective
Build a lightweight RESTful Task Management API using Node.js and Express.js that supports CRUD operations, input validation, centralized error handling, and in-memory storage without an external database.

## 2. Technologies Used
- **Runtime & Framework:** Node.js (ES Modules), Express.js 5
- **Validation:** Zod
- **Authentication (Bonus):** `jsonwebtoken`, `dotenv`
- **Testing:** Vitest, Supertest, `@vitest/coverage-v8`

## 3. Folder Structure
- `src/app.js` / `src/server.js`: Express app configuration and HTTP server startup.
- `src/data/tasks.js`: In-memory `tasks` array and `resetTasks()` helper.
- `src/services/task.service.js`: CRUD, filtering, searching, sorting, and pagination logic.
- `src/controllers/`: Request/response handling (`task.controller.js`, `auth.controller.js`).
- `src/routes/`: Route definitions (`task.routes.js`, `auth.routes.js`).
- `src/validators/task.validator.js`: Zod schemas for body, UUID params, and query params.
- `src/middleware/`: Validation, JWT auth, 404 handler, and centralized error handler.

## 4. In-Memory Storage & Array Operations
Tasks are stored in a plain JavaScript array (`tasks = []`) in `src/data/tasks.js`.
- **`push()` (`POST /tasks`):** Appends a new task with a server-generated `crypto.randomUUID()` and ISO timestamps. Amortized $O(1)$ time.
- **`find()` (`GET /tasks/:id`):** Linearly scans `tasks` for a matching `id`. $O(n)$ time.
- **`findIndex()` (`PUT /tasks/:id`, `DELETE /tasks/:id`):** Locates the task index ($O(n)$) so `PUT` can replace it while preserving `id` and `createdAt`, and `DELETE` can remove it with **`splice(index, 1)`** ($O(n)$).
- **`filter()`, `sort()`, `slice()` (`GET /tasks`):** Applied in order: filter by `status`/`priority`, case-insensitive `search` on `title`/`description`, non-mutating `[...result].sort()` ($O(n \log n)$), and `slice(offset, offset + limit)` ($O(k)$) when `page` or `limit` is provided.

## 5. Validation & Error Handling
- **Zod (`task.validator.js`):** Enforces non-empty trimmed strings for `title` (max 100) and `description` (max 500), valid enums (`status`, `priority`), valid UUIDs on `:id`, and `.strict()` to reject unknown or protected fields (`id`, `createdAt`, `updatedAt`).
- **Error Middleware (`error.middleware.js`):** Catches `ApiError`, malformed JSON (`400 INVALID_JSON`), oversized payloads (`413`), and unexpected errors (`500`) without exposing stack traces.

## 6. Authentication & Authorization (Bonus)
`POST /auth/login` issues a signed JWT for demo `admin` and `viewer` accounts configured via `.env`. `GET` endpoints are public; `POST`, `PUT`, and `DELETE` require `admin` role (`401` if missing/invalid token, `403` if `viewer`).

## 7. Testing & Limitations
- **Testing:** 14 automated tests in `tests/tasks.test.js` and `tests/auth.test.js` using Vitest and Supertest, with `resetTasks()` between tests.
- **Limitations:** In-memory data is lost on server restart; linear array scans ($O(n)$) would be replaced by a database with indexed lookups in production.
