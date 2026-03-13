# Personal Expense Tracker

Full-stack expense tracker built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Supabase for authentication and database storage.

## Features

- Email/password registration and login with Supabase auth
- Protected dashboard with redirect for unauthenticated users
- Add, list, and delete expenses
- Dashboard total expense amount
- Next.js route handlers for expense CRUD operations
- Row Level Security guidance for user-scoped access

## Project Structure

```text
app/
  login/
  register/
  dashboard/
  api/expenses/
components/
  AuthForm.tsx
  ExpenseForm.tsx
  ExpenseList.tsx
  Navbar.tsx
lib/
  supabase/
    server.ts
  supabaseClient.ts
  types.ts
middleware.ts
supabase/
  schema.sql
```

## Supabase Setup

1. Create a Supabase project.
2. In the Supabase SQL editor, run the SQL in `supabase/schema.sql`.
3. In Authentication, enable the Email provider.
4. Copy `.env.local.example` to `.env.local`.
5. Add your project URL and anon key from Supabase.

Example `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## API Routes

- `POST /api/expenses/add`
- `GET /api/expenses`
- `DELETE /api/expenses/[id]`

All routes require an authenticated Supabase user and filter by `user_id`.
