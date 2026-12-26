# CyberLab - Installation Guide

## 1. Overview

This guide explains how to configure and run CyberLab in a local development environment.

CyberLab consists of:
- React and TypeScript frontend.
- Node.js and Express backend.
- PostgreSQL database.

## 2. Prerequisites

Install:
- Node.js and npm.
- PostgreSQL.
- Git.
- Visual Studio Code or another code editor.

Verify installations:

```powershell
node --version
npm --version
git --version
psql --version
```

## 3. Clone the Repository

```powershell
git clone https://github.com/RKS-Lab-Dev/fullstack-web-application.git
cd fullstack-web-application
```

## 4. Configure PostgreSQL

Create the database and application account using a PostgreSQL administrator account:

```sql
CREATE DATABASE cyberlab_db;
CREATE USER cyberlab_app WITH PASSWORD 'YOUR_PASSWORD';
```

Run the migrations in order on a new database:

```powershell
psql -U postgres -h localhost -p 5432 -d cyberlab_db -f .\database\migrations\001_initial_schema.sql
psql -U postgres -h localhost -p 5432 -d cyberlab_db -f .\database\migrations\002_vulnerability_details.sql
```

Grant the application account the required database, table, and sequence privileges.

Do not rerun these migrations on an existing database that already contains the tables.

## 5. Configure the Backend

```powershell
cd backend
Copy-Item .env.example .env
```

Configure `backend/.env`:

```dotenv
PORT=3000
FRONTEND_URL=http://localhost:5173
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cyberlab_db
DB_USER=cyberlab_app
DB_PASSWORD=YOUR_PASSWORD
```

Replace `YOUR_PASSWORD` with the PostgreSQL application account password.

Install dependencies and start the backend:

```powershell
npm install
npm run dev
```

API base URL: `http://localhost:3000`

Health endpoint: `http://localhost:3000/api/health`

## 6. Configure the Frontend

Open a second terminal at the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 7. Build and Type Checks

Backend, from the `backend` directory:

```powershell
npm run typecheck
npm run build
```

Frontend, from the `frontend` directory:

```powershell
npm run typecheck
npm run build
```

## 8. Troubleshooting

### PostgreSQL connection errors

Check that:
- PostgreSQL is running.
- Host and port are correct.
- The database exists.
- Credentials are correct.
- The application account has the required privileges.

### Port already in use

Check whether another process is using port `3000` or `5173`.

### Frontend cannot reach the API

Check that the backend is running and that the frontend API configuration points to the correct backend URL.

## 9. Development Notes

CyberLab is a development and learning project.

Authentication, authorization, automated security testing, and production deployment hardening remain future improvements.