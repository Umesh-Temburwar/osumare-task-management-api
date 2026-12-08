# Interview Preparation

1. **Why Express.js?** Minimalist, unopinionated Node.js web framework ideal for REST APIs and middleware pipelines.
2. **Why `app.js` separate from `server.js`?** Allows Supertest to import `app` without binding a network port during tests.
3. **Why `crypto.randomUUID()`?** Built into Node.js, generates RFC 4122 v4 UUIDs with zero external dependencies.
4. **PUT vs PATCH?** `PUT` replaces the entire resource (all required fields must be sent); `PATCH` applies partial updates.
5. **Why `204 No Content` for DELETE?** Standard HTTP semantics indicating the resource was deleted and no response body is needed.
6. **Middleware execution order?** Request parsers (`express.json`) -> routes -> `notFoundHandler` -> `errorHandler` (4-arg `(err, req, res, next)`).
7. **Authentication vs Authorization?** Authentication verifies *who* you are (JWT); Authorization verifies *what* you can do (`admin` vs `viewer`).
8. **Why non-mutating sort (`[...result].sort(...)`)?** `Array.prototype.sort` mutates in place; copying preserves insertion order in `tasks`.
