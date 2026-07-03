# MengHuy — Portfolio

Minimalist single-page portfolio. Laravel 11 API backend + Next.js 15 frontend.

## Prerequisites

- PHP 8.2+ with Composer
- Node.js 18+
- MySQL (or change DB_CONNECTION to sqlite in backend/.env)

## Quick Start

### 1. Backend (Laravel 11)

```bash
cd backend
cp .env.example .env
# Edit .env: set DB_DATABASE=portfolio, DB_USERNAME, DB_PASSWORD
php artisan key:generate
php artisan migrate --seed
php artisan serve
# Runs on http://localhost:8000
```

### 2. Frontend (Next.js 15)

```bash
cd frontend
cp .env.local.example .env.local
# Edit .env.local if backend runs on a different port
npm install
npm run dev
# Runs on http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List all projects ordered by `order` |
| POST | `/api/contact` | Submit contact form (name, email, message) |
