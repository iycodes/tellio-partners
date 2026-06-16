# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
pnpm dlx sv@0.16.1 create --template minimal --types ts --add tailwindcss="plugins:typography" prettier mcp="ide:other+setup:remote" eslint sveltekit-adapter="adapter:node" --install pnpm partners
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
pnpm run dev --host 127.0.0.1 --port 5175

# or use the default Vite port
pnpm run dev
```

## Environment

Copy `.env.example` to `.env` for local development:

```sh
cp .env.example .env
```

Required server-side envs:

- `TELLIO_API_BASE_URL`: Tellio dashboard/API authority. Local default is `http://localhost:5173`.
- `PARTNER_APP_AUTH_SECRET`: shared secret sent by the partner app backend as `x-tellio-partner-app-secret` when calling Tellio partner auth endpoints. This must match Tellio's configured partner app secret.
- `LOG_LEVEL`: server log level for Pino. Supported values: `trace`, `debug`, `info`, `warn`, `error`, `fatal`, `silent`. Defaults to `debug` in development and `info` in production.

Production example:

```sh
TELLIO_API_BASE_URL=https://dashboard.tellio.review
PARTNER_APP_AUTH_SECRET=replace-with-production-shared-secret
LOG_LEVEL=info
```

The partner MVP uses the partner app login form only. Login submits to the partner app backend, then the backend calls Tellio's `/api/auth/partner/login` with `x-tellio-partner-app-secret`. The partner app stores returned partner access and refresh tokens in host-only cookies and sends the access token as a bearer token for `/api/partners/*` calls. Refresh uses `/api/auth/partner/refresh` with the same secret header and `{ refreshToken }` body.

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
