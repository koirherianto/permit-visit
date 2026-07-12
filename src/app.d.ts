// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces.
// Platform base fields (ctx, caches, cf) come from @sveltejs/adapter-cloudflare ambient types.

type CloudflareEnv = {
	PUBLIC_API_URL: string;
	PUBLIC_CC: string;
	ASSETS: Fetcher;
};

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		interface Platform {
			env: CloudflareEnv;
		}
	}
}

export {};
