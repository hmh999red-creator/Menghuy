# Portfolio Frontend — Next.js

Single-page portfolio with server-rendered projects (from Laravel API) and a client-side contact form.

## Requirements

- Node.js 18+
- npm 9+
- Backend running on http://localhost:8000

## Setup

```bash
# 1. Copy env
cp .env.local.example .env.local
# .env.local already points to http://localhost:8000 — change if needed

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Laravel API base URL |

## Project Structure

```
app/
  layout.tsx        ← Root layout, Inter font, ThemeProvider
  page.tsx          ← Assembles all sections
  globals.css       ← Tailwind v4 + CSS custom properties

components/
  Nav.tsx           ← Sticky nav with blur, dark mode toggle
  Hero.tsx          ← Full-viewport hero
  About.tsx         ← Bio section
  Experience.tsx    ← Timeline
  Projects.tsx      ← Server Component — fetches from API
  Skills.tsx        ← Skill group pills
  Contact.tsx       ← Client Component — contact form
  ThemeProvider.tsx ← Applies saved/system theme on load
  ui/
    Button.tsx      ← primary / secondary / ghost variants
    Card.tsx        ← Surface card with hover border
    Input.tsx       ← Labeled input with error state
    Textarea.tsx    ← Labeled textarea with error state

hooks/
  useTheme.ts       ← Reads/writes theme to localStorage

lib/
  api.ts            ← fetchProjects() and submitContact()
```
