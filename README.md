# Taskwell

Taskwell is a personal to-do list manager built with SvelteKit, Better Auth, and MongoDB. Sign in with GitHub to create, edit, categorize, and complete tasks in a private account.

## Features

- GitHub single sign-on through Better Auth
- Private task lists scoped to the signed-in user
- Create, edit, complete, and reopen tasks
- Categories with filtered active and completed task views
- Responsive layout and one-line task previews
- Server-rendered SvelteKit pages and form actions backed by MongoDB

## Run locally

1. Install Node.js and MongoDB (or create a MongoDB Atlas database).
2. Install project dependencies:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env` and set the values described below.
4. In GitHub Developer Settings, create an OAuth App. Set its callback URL to:

   ```text
   http://localhost:5173/api/auth/callback/github
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

## Environment variables

| Variable               | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `MONGODB_URI`          | MongoDB connection string                          |
| `MONGODB_DATABASE`     | Optional database name (defaults to `taskwell`)    |
| `BETTER_AUTH_SECRET`   | A private random secret, at least 32 characters    |
| `BETTER_AUTH_URL`      | Canonical app URL, such as `http://localhost:5173` |
| `GITHUB_CLIENT_ID`     | GitHub OAuth app client ID                         |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret                     |

Never commit `.env` or OAuth credentials.

## Deploy to Vercel

1. Import this repository into Vercel and select the SvelteKit framework preset.
2. Add all required environment variables in the Vercel project settings. Use your production URL for `BETTER_AUTH_URL`.
3. Add `https://YOUR-DOMAIN/api/auth/callback/github` as an allowed callback URL in the GitHub OAuth App settings.
4. Deploy. The Vercel SvelteKit adapter is configured in `vite.config.js`.

## Validation

```sh
npm run lint
npm run build
```
