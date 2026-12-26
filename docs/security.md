# CyberLab — Security Design and Controls

## 1. Purpose

This document describes the security controls currently implemented in CyberLab, a cybersecurity management platform developed as a full-stack learning and portfolio project.

It distinguishes implemented controls from security capabilities that remain planned.

## 2. Implemented Security Controls

### 2.1 HTTP Security Headers

The Express application uses Helmet to apply HTTP security-related response headers.

Implementation:
- `backend/app.ts`

### 2.2 Cross-Origin Resource Sharing

The API uses the CORS middleware and restricts the configured origin to the frontend URL.

The origin is configured through the `FRONTEND_URL` environment variable.

Implementation:
- `backend/app.ts`

### 2.3 Request Payload Size

The Express JSON body parser is configured with a 10 KB request-size limit.

This helps restrict excessively large JSON request bodies.

Implementation:
- `backend/app.ts`

### 2.4 Input Validation

API controllers validate incoming data before database operations.

Examples include:
- Required fields and non-empty strings.
- Allowed severity values.
- Allowed vulnerability and scan statuses.
- CVE identifier format.
- CVSS scores between 0 and 10.
- Positive integer identifiers for update operations.
- Maximum lengths for selected fields.

Implementation:
- `backend/Controllers/security-events.controller.ts`
- `backend/Controllers/vulnerabilities.controller.ts`
- `backend/Controllers/pentest.controller.ts`

### 2.5 SQL Injection Mitigation

Database queries use parameterized SQL statements rather than directly concatenating user-provided values into SQL commands.

This reduces SQL injection risk for the implemented database operations.

Implementation:
- Backend controllers using the PostgreSQL connection pool.

### 2.6 Database Constraints

PostgreSQL enforces additional data-integrity rules through constraints.

Examples include:
- Unique user email addresses.
- Allowed severity values.
- Allowed vulnerability statuses.
- Allowed penetration-testing campaign statuses.
- CVE identifier format.
- CVSS score range.

Implementation:
- `database/migrations/001_initial_schema.sql`
- `database/migrations/002_vulnerability_details.sql`

### 2.7 Environment Configuration

Database credentials and application configuration are supplied through environment variables.

The local `.env` file is excluded from Git through `.gitignore`.

A `.env.example` file documents the expected configuration variables without containing real credentials.

## 3. Database Access

The backend connects to PostgreSQL through the `pg` connection pool.

The pool is configured with:
- Maximum 10 connections.
- 30-second idle timeout.
- 5-second connection timeout.

The application uses a dedicated PostgreSQL account named `cyberlab_app` in the local development environment.

Database permissions should follow the principle of least privilege.

## 4. Security Limitations

CyberLab is a development and learning project. The following capabilities are not yet implemented:

- User authentication.
- Session management or token-based authentication.
- API authorization.
- Role-based access control enforcement.
- Password hashing and account registration workflows.
- Rate limiting.
- Centralized security audit logging.
- Automated dependency and vulnerability scanning.
- Automated security testing.
- Production secrets management.
- Dedicated security monitoring and alerting.

Although the initial database schema contains a `users` table and role values, this does not mean that authentication or role-based authorization is currently enforced by the application.

## 5. Planned Security Improvements

Potential future improvements include:

1. Implement secure authentication and password hashing.
2. Enforce role-based authorization on protected API routes.
3. Add rate limiting and abuse protection.
4. Introduce centralized error handling and security logging.
5. Add automated dependency and application security checks.
6. Implement automated API security tests.
7. Review deployment configuration and secrets management.
8. Add audit trails for sensitive operations.

## 6. Security Scope

The current implementation demonstrates foundational secure development practices, including request validation, HTTP security headers, restricted CORS configuration, parameterized SQL queries, database constraints, and environment-based configuration.

It is not a production-hardened security platform and does not currently perform automated SIEM monitoring or technical penetration testing.
