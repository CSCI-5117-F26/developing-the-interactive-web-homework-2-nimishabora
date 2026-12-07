# Taskwell

Taskwell is a SvelteKit to-do app prototype. It includes a demo sign-in, a protected task workspace, and task creation, editing, and completion flows.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL and choose **Continue with demo account** to enter the workspace.

## Prototype limitations

- Sign-in is a demo-only cookie, not single sign-on. Do not use it to protect real user data.
- Tasks are stored in the browser's `localStorage`, not MongoDB. They are only available in the same browser profile and can be cleared by the user.
- For a deployable app with real accounts and private data, replace the demo sign-in and browser storage with the requested authentication provider and server-side database.

## Validate

```sh
npm run lint
npm run build
```
