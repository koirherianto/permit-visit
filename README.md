# Permit Visit

SvelteKit form app for permit/visit requests. Data is handled by an external Laravel API (`PUBLIC_API_URL`). This branch is set up for **Cloudflare Workers** (with Workers Static Assets) via `@sveltejs/adapter-cloudflare`.

## Developing

```sh
npm install
cp .env.example .env   # edit PUBLIC_API_URL / PUBLIC_CC
npm run dev
```

Open the local Vite URL (usually `http://localhost:5173`).

## Building

```sh
npm run build
```

Output for Cloudflare: `.svelte-kit/cloudflare` (Worker entry `_worker.js` + static assets).

## Cloudflare Workers

### Config

| Item | Value |
|------|--------|
| Platform | Cloudflare Workers + Static Assets |
| Adapter | `@sveltejs/adapter-cloudflare` |
| Config file | `wrangler.jsonc` |
| Worker entry | `.svelte-kit/cloudflare/_worker.js` |
| Assets dir | `.svelte-kit/cloudflare` |
| Compat flags | `nodejs_compat` |

Public runtime vars (also in `wrangler.jsonc`):

- `PUBLIC_API_URL` — Laravel API base URL
- `PUBLIC_CC` — company skin (`IED` or `CFK`)

### Deploy (CLI)

Requires [Wrangler login](https://developers.cloudflare.com/workers/wrangler/commands/#login):

```sh
npx wrangler login
npm run deploy
```

### Local Cloudflare runtime preview

```sh
npm run preview:cloudflare
```

This runs `vite build` then `wrangler dev` against the Workers runtime (closer to production than `vite preview`).

### Git / dashboard deploy

In **Workers & Pages → Create → Workers**:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Or connect the repo and use the Wrangler config in the project root

Set `PUBLIC_API_URL` and `PUBLIC_CC` as Worker variables if you need different values per environment.

### Types for bindings

```sh
npm run cf-typegen
```

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Vite preview of build |
| `npm run preview:cloudflare` | Build + Wrangler local Workers runtime |
| `npm run deploy` | Build + deploy to Cloudflare Workers |
| `npm run cf-typegen` | Generate Worker env types |
| `npm run check` | `svelte-check` |
| `npm test` | Unit tests |
