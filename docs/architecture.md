# CyberLab — Technical Architecture

## 1. Overview

CyberLab is structured as a full-stack web application with three main technical components:

- A React and TypeScript frontend.
- A Node.js and Express REST API.
- A PostgreSQL relational database.

The frontend communicates with the backend through HTTP requests. The backend processes incoming requests, validates input data, executes SQL queries, and returns JSON responses.

## 2. High-Level Architecture

```text
+---------------------------+
|       Web Browser         |
|                           |
| React + TypeScript        |
| React Router              |
+-------------+-------------+
              |
              | HTTP / JSON
              v
+---------------------------+
|       Express API         |
|                           |
| Routes                    |
| Controllers               |
| Middleware                |
| Database Configuration    |
+-------------+-------------+
              |
              | SQL queries
              v
+---------------------------+
|       PostgreSQL          |
|                           |
| users                     |
| security_events           |
| vulnerabilities            |
| pentest_scans             |
+---------------------------+
```

## 3. Frontend Architecture

The frontend is located in the `frontend/` directory.

It uses React, TypeScript, React Router, Vite, and Tailwind CSS.

Main application routes include:

| File | Responsibility |
|---|---|
| `home.tsx` | Main dashboard |
| `soc.tsx` | Security event management |
| `vulnerabilities.tsx` | Vulnerability management |
| `pentest.tsx` | Pentest campaign tracking |
| `reports.tsx` | Reports page |
| `layout.tsx` | Shared application layout |

### API communication

The file `frontend/app/services/api.ts` centralizes communication with the backend.

It defines TypeScript interfaces for API data and provides functions to:

- Retrieve dashboard information.
- Retrieve security events.
- Create security events through the API.
- Retrieve and create vulnerabilities.
- Update vulnerability statuses.
- Retrieve and create pentest campaigns.
- Update pentest campaign statuses.

The API base URL is currently configured as:

`http://localhost:3000/api`

## 4. Backend Architecture

The backend is located in `backend/`.

It uses Node.js, Express, and TypeScript.

### Application entry points

- `server.ts` loads environment configuration and starts the HTTP server.
- `app.ts` configures Express, middleware, API routes, and the 404 response.
- `Configuration/database.ts` configures the PostgreSQL connection pool.

### Routes

The `Routes/` directory contains the API route definitions:

- `health.routes.ts`
- `dashboard.routes.ts`
- `security-events.routes.ts`
- `vulnerabilities.routes.ts`
- `pentest.routes.ts`

### Controllers

The `Controllers/` directory contains request-handling logic:

- `security-events.controller.ts`
- `vulnerabilities.controller.ts`
- `pentest.controller.ts`

Controllers validate incoming data, execute database queries, and return appropriate HTTP responses.

The current implementation uses controllers to communicate directly with the PostgreSQL connection pool. Separate business-service and model implementations have not yet been added.

### Middleware

The application uses:

- Helmet for HTTP security headers.
- CORS for frontend/backend cross-origin communication.
- Express JSON parsing with a request body size limit.

## 5. Database Architecture

CyberLab uses PostgreSQL for persistent data storage.

The database connection is managed through the `pg` package and a connection pool.

The pool is configured with:

- Environment-based connection parameters.
- A maximum of 10 connections.
- An idle timeout of 30 seconds.
- A connection timeout of 5 seconds.

### Main database tables

| Table | Description |
|---|---|
| `users` | User account and role structure |
| `security_events` | Security event records |
| `vulnerabilities` | Vulnerability and remediation records |
| `pentest_scans` | Pentest campaign tracking records |

### Database migrations

SQL migrations are stored in `database/migrations/`.

- `001_initial_schema.sql` creates the initial tables and indexes.
- `002_vulnerability_details.sql` adds CVE identifiers, CVSS scores, remediation information, validation constraints, and a CVE index.

Database constraints help enforce valid severity levels, statuses, CVE formats, and CVSS score ranges.

## 6. Request and Data Flow

A typical request follows these steps:

1. A user interacts with a frontend page.
2. The frontend calls a function from `app/services/api.ts`.
3. The function sends an HTTP request to the Express API.
4. Express forwards the request to the corresponding route and controller.
5. The controller validates the incoming data.
6. The controller executes a parameterized SQL query through the PostgreSQL pool.
7. PostgreSQL returns the query result.
8. The backend sends a JSON response with an appropriate HTTP status.
9. The frontend processes the response and updates the interface.

## 7. Security Design

The current architecture includes several foundational security controls:

- Helmet middleware for HTTP security headers.
- Explicit CORS origin configuration.
- JSON request body size limitation.
- Parameterized SQL queries to reduce SQL injection risk.
- Backend input validation.
- PostgreSQL constraints for data integrity.
- Environment variables for database credentials.
- Git ignore rules for local environment files.

These controls provide a foundation for secure development but do not constitute a complete production security architecture.

## 8. Current Architectural Limitations

The following capabilities remain future improvements:

- Authentication and authorization.
- Role-based access enforcement.
- Dedicated service and model layers.
- Automated test coverage.
- Centralized API error-handling middleware.
- Environment-specific frontend API configuration.
- Live SIEM integration and automated event ingestion.
- Automated penetration testing execution.

The current architecture is intended for development and demonstration purposes.

## 9. Future Architecture Improvements

Potential improvements include:

- Introducing dedicated service and repository layers.
- Implementing authentication and role-based access control.
- Adding automated unit, integration, and end-to-end tests.
- Centralizing error handling and request validation.
- Separating development and production configuration.
- Integrating external security monitoring and scanning tools.
