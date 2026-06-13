# Full Stack Base

This repository contains a minimal full-stack starter with:

- `FE-nextJs`: Next.js frontend shell
- `BE-nestJs`: NestJS backend base infrastructure

Business features were intentionally removed to keep only the reusable foundation.

## Run as one local web app

1. Start backend:

```bash
cd BE-nestJs
cp .env.example .env
yarn
yarn dev
```

Backend runs on `http://localhost:8081` by default.

2. Start frontend in a second terminal:

```bash
cd FE-nextJs
cp .env.example .env
yarn
yarn dev
```

Frontend runs on `http://localhost:3000` and proxies `/api/*` to backend using `API_PROXY_TARGET`.

## Base endpoints

- Frontend home: `http://localhost:3000`
- Backend health: `http://localhost:8081/health`
- Backend Swagger: `http://localhost:8081/documentation`
