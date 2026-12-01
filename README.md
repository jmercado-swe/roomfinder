# RoomFinder

RoomFinder is a web app where room owners post rooms for rent and renters search for an affordable room that fits their budget. Renters can filter rooms by location and price, open a room to see the details, and send the owner an inquiry. Owners manage their listings and see the inquiries they receive on their profile page.

**Live site:** https://YOUR-VERCEL-URL.vercel.app

## Team Members

- Jervy Mercado ([@jmercado-swe](https://github.com/jmercado-swe))
- Emiliano Rivero ([@EmiRivero2003](https://github.com/EmiRivero2003))
- Lisa Oluchi Sangqu ([@LisaOluchi](https://github.com/LisaOluchi))

## Features

- Browse all rooms and filter by location, min price and max price (filters live in the URL so results can be shared)
- Room details page with price, location, description and owner
- Sign up, log in and log out (Auth.js v5 with email and password)
- Protected pages: `/rooms/new`, `/rooms/[id]/edit` and `/profile` need a logged-in user
- Owners can create, edit and delete their own rooms (CRUD on **rooms**)
- Renters send inquiries from a client component that calls the API route. Owners mark inquiries as answered and renters can delete inquiries they sent (CRUD on **inquiries**)
- Profile page with "My Listings", "Inquiries for My Rooms" and "Inquiries I Sent"
- Form validation with helpful error messages, responsive layout, and accessible forms

## Demo Accounts

| Role   | Email              | Password          |
| ------ | ------------------ | ----------------- |
| Owner  | owner@example.com  | `RoomFinder2026!` |
| Renter | renter@example.com | `RoomFinder2026!` |

You can also create your own account on the Sign up page.

## Tech Stack

- Next.js 16 (App Router) with TypeScript
- Tailwind CSS v4
- Neon serverless Postgres (`@neondatabase/serverless`)
- Auth.js v5 (`next-auth`) with the Credentials provider and bcrypt password hashing
- Zod for validation
- ESLint + Prettier
- Deployed on Vercel

## Project Structure

```
app/                  Pages (App Router) and API routes
  api/rooms/          Route handlers (see API below)
  rooms/[id]/         Room details and edit pages
  profile/ login/ signup/
components/           Reusable UI (RoomCard, RoomForm, FilterBar, EmptyState, FieldError, ...)
lib/data/             Database queries (users, rooms, inquiries)
lib/actions/          Server Actions (auth, rooms, inquiries)
sql/                  schema.sql and seed.sql
auth.ts, auth.config.ts, proxy.ts   Auth.js setup and route protection
```

## Setup (Local)

1. Clone the repo and install packages:

   ```bash
   git clone https://github.com/jmercado-swe/roomfinder.git
   cd roomfinder
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```
   DATABASE_URL=postgres://...your Neon connection string...
   AUTH_SECRET=...a long random string (run: npx auth secret)...
   ```

   If the project is linked to Vercel you can run `vercel env pull .env.local` instead. Never commit `.env.local`.

3. Create the tables and sample data. Run `sql/schema.sql` and then `sql/seed.sql` in the Neon SQL editor (or the Vercel Storage query page).

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

Useful scripts: `npm run lint`, `npm run format`, `npm run format:check`, `npm run build`.

## Deployment (Vercel)

1. Import the GitHub repo in Vercel.
2. In the project go to **Storage**, create a **Neon** Postgres database and connect it to all environments. This adds `DATABASE_URL`.
3. In **Settings → Environment Variables** add `AUTH_SECRET` for all environments.
4. Run `sql/schema.sql` and `sql/seed.sql` against the database.
5. Every push to `main` deploys to production. Pull requests get preview deployments.

## API Documentation

### `GET /api/rooms`

Returns rooms as JSON, newest first. All query parameters are optional.

| Param      | Type   | Example  | Description                       |
| ---------- | ------ | -------- | --------------------------------- |
| `location` | string | `Manila` | Matches part of the location text |
| `minPrice` | number | `3000`   | Lowest monthly price in pesos     |
| `maxPrice` | number | `9000`   | Highest monthly price in pesos    |

Responses:

- `200` – array of rooms: `{ id, ownerId, ownerName, title, description, price, location, createdAt }`
- `400` – `{ "error": "..." }` if a price is not a number

Example: `GET /api/rooms?location=Manila&maxPrice=9000`

### `POST /api/rooms/[id]/inquiries`

Sends an inquiry to the owner of room `[id]`. Requires a logged-in user (session cookie). Used by the `InquiryForm` client component on the room details page.

Request body (JSON):

```json
{ "message": "Hi! Is this room still available?" }
```

`message` must be 10–1000 characters.

Responses:

- `201` – the new inquiry: `{ id, roomId, roomTitle, senderId, senderName, senderEmail, message, answered, createdAt }`
- `400` – invalid JSON or message too short/long
- `401` – not logged in
- `403` – you can't send an inquiry to your own room
- `404` – room not found
- `500` – database error

### `GET/POST /api/auth/[...nextauth]`

Auth.js routes for the session (handled by the library).

### Server Actions

Forms use Server Actions in `lib/actions/`: `signup`, `authenticate`, `signOutAction`, `createRoom`, `updateRoom`, `deleteRoom`, `toggleInquiryAnswered`, `deleteInquiry`. Every action checks the logged-in user on the server, and owners can only change their own rooms.

## Database

- **users** – id, name, email (unique), password (bcrypt hash), created_at
- **rooms** – id, owner_id → users, title, description, price, location, created_at
- **inquiries** – id, room_id → rooms, sender_id → users, message, answered, created_at

Deleting a room also deletes its inquiries (`ON DELETE CASCADE`).

## Team Workflow

- The `main` branch is protected. No direct pushes.
- Create a feature branch for each task, for example `feature/database-auth`.
- Open a Pull Request into `main` and merge it after checks pass.
- Run `npm run lint` and `npm run format` before opening a Pull Request.

## Known Issues / Limitations

- No image uploads yet. Rooms are text only.
- Inquiries are one-way. Owners reply by email outside the app and then mark the inquiry as answered.
- No password reset or email verification.
- No pagination. Fine for the current number of rooms but will be needed as listings grow.

## Project Specification

See `specs/` for the specification and `docs/architecture.md` for the architecture.
