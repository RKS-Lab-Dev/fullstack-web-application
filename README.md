# CyberLab — Full-Stack Cybersecurity Management Platform

CyberLab is a full-stack web application designed to centralize and manage cybersecurity-related information through a web dashboard.

The project combines a React and TypeScript frontend, a Node.js and Express REST API, and a PostgreSQL database. It focuses on three main areas: Security Operations Center (SOC) event management, vulnerability management, and penetration testing campaign tracking.

This project is developed as a cybersecurity and software engineering lab to demonstrate full-stack development, REST API design, relational database integration, and secure development practices.

## Project Objectives

- Build a full-stack application with a clear frontend/backend separation.
- Develop REST API endpoints using Node.js, Express, and TypeScript.
- Store and manage cybersecurity-related data using PostgreSQL.
- Provide interfaces for security event monitoring and vulnerability tracking.
- Manage penetration testing campaigns and their execution status.
- Apply basic security practices to backend development.

## Features

### 1. Security Operations Center (SOC)

- Retrieve and display security events.
- Store event types, titles, descriptions, sources, and severity levels.
- Support four severity levels: low, medium, high, and critical.
- Search and filter events in the frontend.
- Display event statistics.

### 2. Vulnerability Management

- Create and retrieve vulnerability records.
- Track vulnerability severity and remediation status.
- Associate vulnerabilities with affected assets.
- Store CVE identifiers and CVSS scores.
- Record remediation recommendations.
- Update vulnerability statuses:
  - Open
  - In progress
  - Resolved
  - Accepted

### 3. Penetration Testing Campaign Management

- Create penetration testing campaign records.
- Associate campaigns with targets and assessment types.
- Track campaign statuses:
  - Pending
  - Running
  - Completed
  - Failed
- Record campaign creation, start, and completion timestamps.
- Search and filter campaign records.

**Important:** This module currently manages and tracks campaign records. It does not execute automated penetration tests or vulnerability scans.

### 4. Dashboard

- Retrieve dashboard metrics from the backend API.
- Display recent security-related events.
- Provide navigation to the application's main modules.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, React Router |
| Frontend tooling | Vite, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| Database driver | node-postgres (`pg`) |
| Security middleware | Helmet, CORS |
| Configuration | dotenv |
| Version control | Git and GitHub |

## Architecture

CyberLab follows a frontend/backend architecture:

```text
CyberLab
|
+-- frontend/
|   +-- app/
|       +-- routes/
|       |   +-- home.tsx
|       |   +-- soc.tsx
|       |   +-- vulnerabilities.tsx
|       |   +-- pentest.tsx
|       |   +-- reports.tsx
|       +-- services/
|           +-- api.ts
|
+-- backend/
|   +-- Configuration/
|   |   +-- database.ts
|   +-- Controllers/
|   +-- Routes/
|   +-- Middleware/
|   +-- Services/
|   +-- Models/
|   +-- app.ts
|   +-- server.ts
|
+-- database/
|   +-- migrations/
|       +-- 001_initial_schema.sql
|       +-- 002_vulnerability_details.sql
|
+-- docs/
+-- tests/
```

The frontend communicates with the backend through HTTP requests to the REST API.

The backend uses Express routes and controllers to process requests and PostgreSQL to persist application data.

## Database

CyberLab uses PostgreSQL with SQL migrations.

The initial schema defines four main tables:

| Table | Purpose |
|---|---|
| `users` | User account and role structure |
| `security_events` | SOC security event records |
| `vulnerabilities` | Vulnerability records and remediation status |
| `pentest_scans` | Penetration testing campaign records |

The vulnerability migration adds:

- CVE identifiers with format validation.
- CVSS scores constrained between 0 and 10.
- Remediation information.
- An index on CVE identifiers.

The `users` table provides a database structure for accounts and roles. Application authentication and authorization are not yet implemented.

## API Endpoints

The main API endpoints include:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/health` | Health endpoint |
| GET | `/api/dashboard` | Dashboard data |
| GET | `/api/security-events` | Retrieve security events |
| POST | `/api/security-events` | Create a security event |
| GET | `/api/vulnerabilities` | Retrieve vulnerabilities |
| POST | `/api/vulnerabilities` | Create a vulnerability |
| PATCH | `/api/vulnerabilities/:id/status` | Update vulnerability status |
| GET | `/api/pentest` | Retrieve campaign records |
| POST | `/api/pentest` | Create a campaign |
| PATCH | `/api/pentest/:id/status` | Update campaign status |

## Installation and Setup

### Prerequisites

Install the following tools:

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/RKS-Lab-Dev/fullstack-web-application.git
cd fullstack-web-application
```

### 2. Configure PostgreSQL

Create a PostgreSQL database and an application user.

Example database configuration:

```sql
CREATE DATABASE cyberlab_db;
CREATE USER cyberlab_app WITH PASSWORD 'your_secure_password';
```

Apply the database migrations in order:

```bash
psql -U postgres -d cyberlab_db -f database/migrations/001_initial_schema.sql
psql -U postgres -d cyberlab_db -f database/migrations/002_vulnerability_details.sql
```

Make sure the application database user has the required permissions on the database tables and identity sequences.

### 3. Configure the backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a local `.env` file using `.env.example` as a starting point.

Configure the following variables:

```dotenv
PORT=3000
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=5432
DB_NAME=cyberlab_db
DB_USER=cyberlab_app
DB_PASSWORD=your_secure_password
```

Do not commit `.env` or expose database credentials.

### 4. Start the backend

From the `backend` directory:

```bash
npm run dev
```

The API is available at:

`http://localhost:3000`

### 5. Configure and start the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend is available at:

`http://localhost:5173`

The frontend API service currently uses `http://localhost:3000/api` as its API base URL.

## Validation

The following development checks have been performed:

- Backend TypeScript type checking.
- Backend production build.
- Frontend TypeScript type checking.
- Frontend production build.
- Manual verification of SOC event management.
- Manual verification of vulnerability creation and status updates.
- Manual verification of penetration testing campaign creation and status updates.
- PostgreSQL connectivity and data persistence checks.

These validations include manual functional checks. A complete automated test suite has not yet been implemented.

## Security Considerations

The project includes several foundational security practices:

- Helmet middleware for HTTP security headers.
- CORS configuration for frontend/backend communication.
- Parameterized SQL queries for database operations.
- Input validation in backend controllers.
- PostgreSQL constraints for data integrity.
- Environment variables for database credentials.
- Git ignore rules for local environment files.

### Current Limitations

CyberLab is a development and learning project, not a production-ready security platform.

Current limitations include:

- Authentication and authorization are not implemented.
- SOC events are managed as application records; there is no live SIEM integration or automatic event ingestion.
- Penetration testing campaigns are tracked but do not execute technical scans.
- Automated backend and frontend test suites are not yet implemented.
- The frontend API base URL is currently configured for local development.

## Roadmap

Potential future improvements:

- Implement authentication and role-based access control.
- Add automated backend and frontend tests.
- Integrate a SIEM or security event ingestion source.
- Integrate controlled vulnerability scanning workflows.
- Add reporting and export capabilities.
- Improve API configuration for different environments.
- Expand technical and security documentation.

## Project Status

**Status: Active Development**

Core dashboard, SOC event management, vulnerability management, penetration testing campaign tracking, and PostgreSQL integration have been implemented and manually validated.

Further development is planned.

## Author

**RKS-Lab-Dev**

GitHub: https://github.com/RKS-Lab-Dev
