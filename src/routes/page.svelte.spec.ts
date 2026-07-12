import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('should render h1', async () => {
		render(Page, {
			data: {
				companyName: 'PT Cahaya Fajar Kaltim',
				logoCompany: '/cfk-logo.png',
				favicon: '/favicon-cfk.ico',
				nomerHrd: '62811599591'
			},
			form: null,
			params: {}
		});
		
		const heading = page.getByRole('heading', { level: 1 });
		await expect.element(heading).toBeInTheDocument();
	});
});
