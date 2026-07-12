# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Deploying to Cloudflare Pages

This project is configured for Cloudflare Pages with `@sveltejs/adapter-cloudflare`.

```sh
npm run build
npm run deploy
```

For a local Cloudflare Pages preview:

```sh
npm run preview:cloudflare
```

Cloudflare settings:

- Build command: `npm run build`
- Build output directory: `.svelte-kit/cloudflare`
- Project name: `permit-visit`

Runtime public variables are defined in `wrangler.jsonc`:

- `PUBLIC_API_URL`
- `PUBLIC_CC`
