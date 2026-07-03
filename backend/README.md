# Portfolio Backend — Laravel 12

REST API for the portfolio: projects listing and contact form.

## Requirements

- PHP 8.2+
- Composer
- MySQL 8+ (or SQLite for quick local dev)

## Setup

```bash
# 1. Copy env and configure
cp .env.example .env

# 2. Edit .env — set your DB credentials:
#    DB_DATABASE=portfolio
#    DB_USERNAME=your_user
#    DB_PASSWORD=your_password
#
# For SQLite (no MySQL needed): change DB_CONNECTION=sqlite
# and comment out DB_HOST / DB_PORT / DB_DATABASE / DB_USERNAME / DB_PASSWORD

# 3. Generate app key
php artisan key:generate

# 4. Run migrations and seed
php artisan migrate --seed

# 5. Start dev server
php artisan serve
# → http://localhost:8000
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/projects` | Returns all projects ordered by `order` |
| POST | `/api/contact` | Stores contact submission |

### POST /api/contact — Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd love to work with you!"
}
```

### POST /api/contact — Success Response

```json
{ "success": true }
```

## Email Setup

Contact form submissions trigger an email notification via Gmail SMTP. Set these variables in `.env`:

```
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=your@gmail.com
MAIL_FROM_NAME="Your Name"
```

`MAIL_PASSWORD` must be a **Gmail App Password**, not your account password.
Steps to generate one:

1. Enable 2-Step Verification on your Google account first.
2. Visit https://myaccount.google.com/apppasswords, create an app password for "Mail".
3. Paste the 16-character password as `MAIL_PASSWORD`.

If mail sending fails (e.g. wrong credentials), the contact record is still saved to the database and a `WARNING` is written to `storage/logs/laravel.log`. The API still returns `{ "success": true }` to the caller.

## Database Tables

**projects** — id, title, description, stack (JSON array), link (nullable), order (int), timestamps

**contacts** — id, name, email, message, timestamps
