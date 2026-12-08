# Project & Algorithm Report

## 1. Architecture
```mermaid
flowchart LR
  Client --> ExpressApp[Express app.js]
  ExpressApp --> Auth[auth.middleware.js]
  ExpressApp --> Validate[validate.middleware.js]
  Validate --> Controller[task.controller.js]
  Controller --> Service[task.service.js]
  Service --> Store[(In-Memory Array)]
  ExpressApp --> ErrorHandler[error.middleware.js]
```

## 2. Complexity Analysis (In-Memory Array)
| Operation | Algorithm | Time Complexity | Space Complexity |
| :--- | :--- | :--- | :--- |
| Create (`POST /tasks`) | `Array.push` | Amortized $O(1)$ | $O(1)$ |
| Read All (`GET /tasks`) | Filter + Search + Sort + Slice | $O(n \log n)$ when sorted, else $O(n)$ | $O(n)$ |
| Read One (`GET /tasks/:id`) | `Array.find` (linear scan) | $O(n)$ | $O(1)$ |
| Update (`PUT /tasks/:id`) | `Array.findIndex` + replace | $O(n)$ | $O(1)$ |
| Delete (`DELETE /tasks/:id`) | `Array.findIndex` + `splice` | $O(n)$ | $O(1)$ |

## 3. Limitations & Future Improvements
- **Limitation:** Data is lost on server restart because tasks are stored in memory.
- **Future:** Replace `src/data/tasks.js` with PostgreSQL or MongoDB and add indexed lookups ($O(1)$ / $O(\log n)$).
