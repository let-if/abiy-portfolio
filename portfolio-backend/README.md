# Portfolio Backend

Express + Prisma 6 + PostgreSQL.

## Setup
```bash
npm install express cors helmet morgan compression cookie-parser dotenv zod \
  jsonwebtoken bcryptjs multer express-rate-limit @prisma/client@6
npm install -D prisma@6

cp .env.example .env          # edit JWT_SECRET, admin credentials, DATABASE_URL
docker compose up -d          # optional: local PostgreSQL
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```
Health check: GET http://localhost:5000/api/health
