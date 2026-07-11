# Booking Platform API

A RESTful Booking Platform API built using **NestJS**, **TypeScript**, **PostgreSQL**, **Prisma ORM**, **JWT Authentication**, and **Docker**.

The application allows users to register, log in, manage services, and create bookings. Role-based authorization ensures that only administrators can manage services while authenticated users can create and view bookings.

---

# Features

- User Registration
- User Login with JWT Authentication
- Role-Based Authorization (Admin/User)
- Service Management (CRUD)
- Booking Management
- PostgreSQL Database
- Prisma ORM
- Swagger API Documentation
- Docker Support
- Input Validation
- Environment Configuration

---

# Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Passport.js
- Docker
- Swagger (OpenAPI)

---

# Project Structure

```
booking-platform-api
│
├── prisma
│   ├── migrations
│   └── schema.prisma
│
├── src
│   ├── auth
│   ├── bookings
│   ├── services
│   ├── prisma
│   ├── common
│   └── main.ts
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── .env.example
└── README.md
```

---

# Prerequisites

Before running the project, install:

- Node.js (v20 or later)
- Docker Desktop
- Git

---

# Clone the Repository

```bash
git clone https://github.com/Srikanthnaidu13/booking-platform-api.git
```

Move into the project folder:

```bash
cd booking-platform-api
```

---

# Environment Variables

Create a `.env` file in the project root.

Copy the contents from:

```
.env.example
```

Example:

```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/booking_platform?schema=public"

JWT_SECRET=your_jwt_secret

PORT=3000
```

---

# Running with Docker

Build and start the application:

```bash
docker compose up --build
```

The first build may take a few minutes.

Once completed:

- API

```
http://localhost:3000
```

- Swagger Documentation

```
http://localhost:3000/api
```

---

# Running Without Docker

Install dependencies:

```bash
npm install
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Start the application:

```bash
npm run start:dev
```

---

# Authentication

## Register

```
POST /auth/register
```

Example Request

```json
{
  "name": "Srikanth",
  "email": "srikanth@example.com",
  "password": "Password@123"
}
```

---

## Login

```
POST /auth/login
```

Example Request

```json
{
  "email": "srikanth@example.com",
  "password": "Password@123"
}
```

The response returns a JWT Access Token.

---

# Swagger Authorization

1. Open

```
http://localhost:3000/api
```

2. Login using `/auth/login`

3. Copy the Access Token.

4. Click the **Authorize** button (lock icon).

5. Enter

```
Bearer YOUR_ACCESS_TOKEN
```

6. Click **Authorize**.

Now you can access protected endpoints.

---

# API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /auth/register |
| POST | /auth/login |

---

## Services

| Method | Endpoint | Access |
|---------|----------|--------|
| GET | /services | Public |
| GET | /services/{id} | Public |
| POST | /services | Admin |
| PATCH | /services/{id} | Admin |
| DELETE | /services/{id} | Admin |

---

## Bookings

| Method | Endpoint | Access |
|---------|----------|--------|
| POST | /bookings | Authenticated User |
| GET | /bookings | Admin |
| GET | /bookings/{id} | Admin |
| PATCH | /bookings/{id}/status | Admin |

---

# Running Tests

Unit Tests

```bash
npm run test
```

End-to-End Tests

```bash
npm run test:e2e
```

Test Coverage

```bash
npm run test:cov
```

---

# Build Project

```bash
npm run build
```

---

# Docker Commands

Start Containers

```bash
docker compose up --build
```

Stop Containers

```bash
docker compose down
```

View Running Containers

```bash
docker ps
```

---

# Author

**Srikanth S**

GitHub:

https://github.com/Srikanthnaidu13

Repository:

https://github.com/Srikanthnaidu13/booking-platform-api