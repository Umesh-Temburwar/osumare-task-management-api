# Test Report

## 1. Automated Test Results (`npm test` / `npm run test:coverage`)
- **Runner:** Vitest v5.1.2 + Supertest
- **Test Files:** 2 passed (`tests/auth.test.js`, `tests/tasks.test.js`)
- **Total Tests:** 14 passed (3 auth tests, 11 task/health/error tests)
- **Coverage (v8):**
  - Statements: `91.71%`
  - Branches: `80.00%`
  - Functions: `100.00%`
  - Lines: `93.87%`

## 2. Live HTTP Verification (`Invoke-RestMethod`)
- `GET /health` → `ok`
- `POST /auth/login` (admin & viewer) → `200 OK` with JWT
- `POST /tasks` → `201 Created`
- `GET /tasks` → `200 OK` (all tasks)
- `GET /tasks?status=pending&priority=high&search=node&sortBy=title&order=asc&page=1&limit=5` → `200 OK` with pagination metadata
- `GET /tasks/:id` → `200 OK`
- `PUT /tasks/:id` → `200 OK`
- `DELETE /tasks/:id` → `204 No Content`

## 3. Dependency Audit
- `npm audit --omit=dev`: **0 vulnerabilities**
- `npm audit`: 2 moderate vulnerabilities in `minimatch` (transitive `devDependency` of `nodemon` only)
