# Taskwell

Taskwell is a SvelteKit to-do app with Better Auth email/password accounts and MongoDB-backed, per-user tasks and categories.

## Run locally

Set these environment variables in `.env`:

- `MONGODB_URI` or `MONGO_MONGODB_URI`
- `MONGODB_DATABASE`
- `BETTER_AUTH_SECRET` (use a unique secret of at least 32 characters)
- `BETTER_AUTH_URL` (optional; for example, `http://localhost:5173`)

```sh
npm install
npm run dev
```

Open the local URL to create an account or sign in.

## Features

- Tasks and categories are stored in MongoDB and scoped to the signed-in user.
- Create categories on **My tasks**, then filter active and completed tasks by category.
- Assign or change a task's category from its edit page.
- Deleting a category does not delete its tasks.
- All data routes are SvelteKit endpoints; the app does not use a separately hosted API.

## Validate

```sh
npm run lint
npm run build
```
