# Task Management API

This project is a REST API for managing tasks using Node.js and Express.js. It was developed for the Backend Developer assignment at Osumare Marketing Solutions.

The API supports creating, reading, updating, and deleting tasks. All task data is stored in a JavaScript array without using a database.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Zod
- JSON Web Token (JWT)
- Vitest and Supertest
- Postman

## Features

- Create, view, update, and delete tasks
- Validate task title and description
- Handle invalid requests and errors
- Filter tasks by status and priority
- Search tasks by title and description
- Sort tasks and support pagination
- JWT authentication with admin and viewer roles
- Automated API testing

## Installation and Setup

Make sure Node.js and npm are installed on your system.

Install the dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For Linux or macOS:

```bash
cp .env.example .env
```

Configure the required environment variables and start the server:

```bash
npm run dev
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Check server status |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get a task by ID |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |
| POST | /auth/login | Get an authentication token |

Creating, updating, and deleting tasks requires an admin JWT token. Read operations are publicly accessible.

## Sample Task Request

POST /tasks

```json
{
  "title": "Complete assignment",
  "description": "Build and test the REST API",
  "status": "pending",
  "priority": "high"
}
```

Include a valid admin token in the Authorization header.

## Testing

Run the automated tests:

```bash
npm test
```

To generate a coverage report:

```bash
npm run test:coverage
```

The API can also be tested using the Postman collection included in the project.

## Data Storage

Tasks are stored in an in-memory JavaScript array. Since no database is used, all task data is cleared when the server restarts.

Authentication uses demonstration credentials configured through environment variables.

## Documentation

- [API Documentation](docs/API_DOCUMENTATION.md)
- [Project Report](docs/PROJECT_REPORT.md)
- [Test Report](docs/TEST_REPORT.md)
- [Postman Collection](postman/Task-API.postman_collection.json)

## Author

Umesh Temburwar

B.Tech Computer Science and Engineering, 2026