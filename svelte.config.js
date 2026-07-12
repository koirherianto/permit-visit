import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			// Use wrangler.jsonc for local platform proxy (bindings/vars) during dev & preview
			platformProxy: {
				configPath: 'wrangler.jsonc',
				persist: true
			}
		}),
		alias: {
			'@/*': './src/lib/*'
		}
	}
};

export default config;
