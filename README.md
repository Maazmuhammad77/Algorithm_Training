# AlgTraining Backend

Backend API for the **Algorithm Training Management Platform** — Express.js + PostgreSQL (Neon) + Sequelize.

## Tech Stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 20 (ESM) |
| Web framework | Express 5 |
| Database | PostgreSQL (Neon) |
| ORM | Sequelize 6 + `pg` |
| Auth | `jsonwebtoken`, `bcrypt` |
| Security / middleware | `helmet`, `cors`, `morgan`, `dotenv` |
| Testing | Vitest, Supertest |

## Project Structure

```
AlgTraining_backend/
├── migrations/               # Sequelize migrations (empty for now)
├── seeders/                  # Sequelize seeders (empty for now)
├── src/
│   ├── app.js                # Express app (middleware, routes, error handling)
│   ├── server.js             # Entry point: DB connect + HTTP listen + graceful shutdown
│   ├── config/
│   │   ├── env.js            # Loads .env, exposes typed app config
│   │   └── database.cjs      # DB config for both app and sequelize-cli (CJS)
│   ├── db/
│   │   └── sequelize.js      # Single Sequelize instance
│   ├── models/
│   │   └── index.js          # Auto-loads models + associations
│   ├── middlewares/
│   │   ├── notFound.js       # 404 handler
│   │   └── errorHandler.js   # Central error handler
│   ├── routes/
│   │   ├── index.js          # /api router
│   │   └── health.routes.js  # GET /api/health, GET /api/health/db
│   └── utils/
│       └── httpError.js      # HttpError(status, message, details)
├── tests/
│   └── app.test.js
├── .env                      # Local secrets (git-ignored)
├── .env.example              # Template
└── .sequelizerc              # sequelize-cli paths
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a Neon project and copy the **connection string** (it looks like
   `postgresql://user:password@ep-xxxx.region.aws.neon.tech/dbname?sslmode=require`).

3. Put it in `.env`:

   ```env
   DATABASE_URL=postgresql://user:password@ep-xxxx.region.aws.neon.tech/dbname?sslmode=require
   DATABASE_SSL=true
   ```

4. Verify the connection:

   ```bash
   npm run db:migrate:status
   ```

5. Start the dev server:

   ```bash
   npm run dev
   ```

   - `GET http://localhost:5000/api/health` → liveness (no DB)
   - `GET http://localhost:5000/api/health/db` → DB readiness

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start with nodemon |
| `npm start` | Start with node |
| `npm test` | Run Vitest (single run) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run db:migrate` | Run all pending migrations |
| `npm run db:migrate:undo` | Undo the last migration |
| `npm run db:migrate:undo:all` | Undo all migrations |
| `npm run db:migrate:status` | Show migration status |
| `npm run db:seed` | Run all seeders |
| `npm run db:seed:undo` | Undo all seeders |

## Adding a Model

Create a file in `src/models/` that default-exports a Sequelize model initializer; `src/models/index.js` loads it automatically and runs any `static associate(db)` method.

```js
// src/models/user.js
export default (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
    },
    { tableName: 'users' },
  );

  User.associate = (db) => {
    // User.hasMany(db.ProjectMember, { foreignKey: 'userId', as: 'memberships' });
  };

  return User;
};
```

Then generate a migration with the CLI:

```bash
npx sequelize-cli migration:generate --name create-users
```
