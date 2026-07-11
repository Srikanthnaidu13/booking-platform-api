# Booking Platform API

A RESTful Booking Platform API built with **NestJS**, **PostgreSQL**, **Prisma ORM**, **JWT Authentication**, **Role-Based Authorization**, and **Docker**.

This project allows users to register, authenticate, manage services, and create bookings. It also includes Swagger API documentation for easy testing.

---

# Features

- User Registration
- User Login (JWT Authentication)
- Role-Based Access Control (Admin/User)
- Create, Update, Delete Services (Admin Only)
- View Services
- Create Bookings
- View Bookings
- Update Booking Status
- PostgreSQL Database
- Prisma ORM
- Swagger API Documentation
- Dockerized Application

---

# Tech Stack

Backend
- NestJS
- TypeScript
- Prisma ORM

Database
- PostgreSQL

Authentication
- JWT
- Passport.js

Documentation
- Swagger

Containerization
- Docker
- Docker Compose

---

# Project Structure

```
booking-platform-api/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── auth/
│   ├── bookings/
│   ├── services/
│   ├── prisma/
│   ├── common/
│   └── main.ts
│
├── docker-compose.yml
├── Dockerfile
├── package.json
├── README.md
└── .env.example
```

---

# Prerequisites

Install the following before running the project.

- Docker Desktop
- Git

No need to install PostgreSQL or Node.js separately when using Docker.

---

# Clone the Repository

```bash
git clone <your-github-repository-url>
```

Go into the project.

```bash
cd booking-platform-api
```

---

# Environment Variables

Create a file named

```
.env
```

Copy the contents from

```
.env.example
```

Example:

```env
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/booking_platform"
JWT_SECRET=your_secret_key
PORT=3000
```

---

# Run the Application

Build and start everything using Docker.

```bash
docker compose up --build
```

The first build may take several minutes because Docker downloads all required images.

Once completed you should see:

```
Server running at http://localhost:3000
Swagger Docs: http://localhost:3000/api
```

---

# API Documentation

Open Swagger in your browser.

```
http://localhost:3000/api
```

Swagger allows you to test every API endpoint directly from your browser.

---

# Authentication

## Register

POST

```
/auth/register
```

Example

```json
{
  "name": "Srikanth",
  "email": "srikanth@example.com",
  "password": "Password@123"
}
```

---

## Login

POST

```
/auth/login
```

Example

```json
{
  "email": "srikanth@example.com",
  "password": "Password@123"
}
```

The response returns a JWT access token.

Copy this token.

---

# Authorizing Requests

Click the **Authorize** button in Swagger.

Paste the token like this:

```
Bearer your_access_token
```

Now all protected APIs can be accessed.

---

# User Roles

Two roles are supported.

## USER

Can

- Register
- Login
- View Services
- Create Bookings

## ADMIN

Can

- Create Services
- Update Services
- Delete Services
- View All Bookings
- Update Booking Status

---

# Available APIs

## Authentication

- POST /auth/register
- POST /auth/login

## Services

- POST /services
- GET /services
- GET /services/{id}
- PATCH /services/{id}
- DELETE /services/{id}

## Bookings

- POST /bookings
- GET /bookings
- GET /bookings/{id}
- PATCH /bookings/{id}/status
- PATCH /bookings/{id}/cancel

---

# Docker Commands

Start containers

```bash
docker compose up --build
```

Stop containers

```bash
docker compose down
```

View running containers

```bash
docker ps
```

View logs

```bash
docker compose logs
```

---

# Database

This project uses PostgreSQL running inside Docker.

Prisma automatically applies migrations when the application starts.

---

# Default Ports

Application

```
3000
```

PostgreSQL

```
5432
```

Swagger

```
http://localhost:3000/api
```

---

# Testing the Application

1. Register a user.

2. Login.

3. Copy the JWT token.

4. Click Authorize in Swagger.

5. Paste

```
Bearer <token>
```

6. Create a Service.

7. Create a Booking.

8. Retrieve Bookings.

9. Update Booking Status.

---

# Build Status

The project has been tested successfully with

- Docker Compose
- PostgreSQL
- Prisma Migrations
- JWT Authentication
- Swagger
- Role-Based Authorization

---

# Author

Srikanth S
