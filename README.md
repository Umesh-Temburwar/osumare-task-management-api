# Osumare Task Management API

A lightweight, modular RESTful Task Management API built with **Node.js**, **Express.js**, **Zod**, and **in-memory storage** for the Osumare Marketing Solutions Backend Developer assignment.

## Features
- Full CRUD for tasks (`GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`)
- Health check endpoint (`GET /health`)
- Strict input validation with **Zod** (rejects missing/empty fields, invalid enums, invalid UUIDs, unknown/protected fields)
- Centralized error handling & consistent JSON responses
- **Bonus:** Filtering (`status`, `priority`), case-insensitive searching (`search`), non-mutating sorting (`sortBy`, `order`), and pagination (`page`, `limit`)
- **Bonus:** Demonstration JWT authentication (`POST /auth/login`) with `admin` and `viewer` roles
- Automated test suite with **Vitest** and **Supertest**

## Tech Stack
- Node.js (ES Modules), Express.js 5, Zod, `jsonwebtoken`, `dotenv`
- Vitest, Supertest, Nodemon

## Getting Started
```bash
npm install
cp .env.example .env
npm run dev
```

### Commands
- `npm run dev` — Start development server with Nodemon
- `npm start` — Start production server
- `npm test` — Run Vitest + Supertest suite
- `npm run test:coverage` — Run tests with coverage report

## API Endpoints
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Server health check |
| `POST` | `/auth/login` | Public | Obtain JWT token |
| `GET` | `/tasks` | Public | List tasks (filter, search, sort, paginate) |
| `GET` | `/tasks/:id` | Public | Get single task by UUID |
| `POST` | `/tasks` | `admin` | Create a new task |
| `PUT` | `/tasks/:id` | `admin` | Replace an existing task |
| `DELETE` | `/tasks/:id` | `admin` | Delete a task |

## Known Limitations
- **In-memory storage:** All tasks are stored in a JavaScript array (`src/data/tasks.js`). Data is lost when the server restarts.
- **Demo Auth:** Authentication uses environment-configured demo credentials without a user database.

## Documentation
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Project & Algorithm Report](docs/PROJECT_REPORT.md)
- [Test Report](docs/TEST_REPORT.md)
- [Interview Preparation](docs/INTERVIEW_PREPARATION.md)
- [Postman Collection](postman/Task-API.postman_collection.json)
