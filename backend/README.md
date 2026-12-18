# Fern India — Backend API

Backend for the Fern India Digital Business Transformation Platform.

**Stack:** Node.js 20 · Express · MySQL 8 · Sequelize ORM · JWT auth

---

## Day 1 kit — what's in the box

- Express app with Helmet, CORS, rate-limiting, Morgan logging
- MySQL + Sequelize connection with migrations and seeders
- **User model** with roles: `customer`, `designer`, `admin`
- **Auth endpoints**: signup, login, refresh, logout, me
- JWT access + refresh tokens
- bcrypt password hashing
- Joi request validation
- Central error handler with `ApiError` class
- Winston logger
- Postman collection + Jest test suite

---

## Prerequisites

- Node.js **≥ 20.0.0**
- MySQL **≥ 8.0** running locally (or a reachable MySQL server)
- npm (comes with Node)

---

## Setup (first time)

```bash
# 1. Install dependencies
npm install

# 2. Create your .env from the template
cp .env.example .env
# then edit .env and fill in your MySQL password + JWT secrets
# Generate a JWT secret:
#   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# 3. Create the database
npm run db:create

# 4. Run migrations (creates tables)
npm run migrate

# 5. (Optional) Seed demo users
npm run seed
```

**Demo users created by the seeder** (password for all three: `Password@123`)

| Role | Email |
|------|-------|
| admin | admin@fernindia.com |
| designer | designer@fernindia.com |
| customer | customer@fernindia.com |

---

## Running

```bash
# Development (auto-restart on file changes)
npm run dev

# Production
npm start
```

Server starts on `http://localhost:5000` by default.

Health check: `GET http://localhost:5000/health`

---

## API Endpoints (v1)

Base URL: `http://localhost:5000/api/v1`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/signup` | – | Create a new account |
| POST | `/auth/login` | – | Login, returns JWT tokens |
| POST | `/auth/refresh` | – | Get a new access token |
| POST | `/auth/logout` | Bearer | Logout (client discards tokens) |
| GET  | `/auth/me` | Bearer | Get current user profile |

### Example — Signup

```bash
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ravi Kumar",
    "email": "ravi@example.com",
    "phone": "+919876543210",
    "password": "StrongPass@123",
    "role": "customer"
  }'
```

### Example — Login

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ravi@example.com",
    "password": "StrongPass@123"
  }'
```

Response shape:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "id": 1, "uuid": "…", "email": "…", "role": "customer", "..." : "..." },
    "accessToken": "eyJhbGci…",
    "refreshToken": "eyJhbGci…"
  }
}
```

### Example — Authenticated request

```bash
curl http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer <accessToken>"
```

---

## Project structure

```
fern-backend/
├── server.js                       # Entry point
├── package.json
├── .env.example                    # Copy to .env
├── .sequelizerc                    # Sequelize CLI paths
├── postman_collection.json         # Import into Postman
├── migrations/                     # Sequelize migrations
│   └── 20261218000001-create-users.js
├── seeders/                        # Demo data
│   └── 20261218000001-demo-users.js
├── tests/
│   └── auth.test.js                # Jest + Supertest
└── src/
    ├── app.js                      # Express app + middleware
    ├── config/
    │   └── sequelize.config.js
    ├── controllers/
    │   └── authController.js
    ├── middleware/
    │   ├── auth.js                 # authenticate, authorize
    │   ├── errorHandler.js         # central error handler
    │   ├── notFound.js             # 404 handler
    │   └── validate.js             # Joi validator
    ├── models/
    │   ├── index.js                # Sequelize loader
    │   └── user.js
    ├── routes/
    │   ├── index.js
    │   └── authRoutes.js
    ├── services/
    │   └── authService.js          # business logic
    ├── utils/
    │   ├── ApiError.js
    │   ├── jwt.js
    │   └── logger.js
    └── validators/
        └── authValidator.js        # Joi schemas
```

---

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start dev server with nodemon |
| `npm start` | Start prod server |
| `npm run db:create` | Create the MySQL database |
| `npm run migrate` | Run pending migrations |
| `npm run migrate:undo` | Roll back the last migration |
| `npm run seed` | Run all seeders |
| `npm run seed:undo` | Undo all seeders |
| `npm test` | Run Jest tests |
| `npm run lint` | Run ESLint |

---

## Roadmap — modules to build after Day 1

Per the client proposal, these come next in order:

1. **Product Catalog** — categories, products, variants, images
2. **AI Interior Design** — room uploads, AI concept generation, suggestions
3. **Unified E-commerce** — cart, checkout, payments, orders
4. **Project Portal** — customer-side project tracking
5. **Designer Collaboration** — chat, file sharing
6. **After-Sales** — tickets, installation scheduling, warranty
7. **BI Dashboard** — admin analytics

---

## Troubleshooting

**`Access denied for user 'root'@'localhost'`** → wrong `DB_PASSWORD` in `.env`.

**`Unknown database 'fern_india_dev'`** → run `npm run db:create` first.

**`ER_NOT_SUPPORTED_AUTH_MODE`** → on MySQL 8:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

**Port 5000 already in use** → change `PORT` in `.env`.

---

## License

Proprietary — Fern India. All rights reserved.
