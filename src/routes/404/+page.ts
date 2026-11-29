import type { PageLoad } from './$types';

// Prerendered as build/404.html (not 404/index.html): the Worker serves it, with status 404,
// for any URL that has no file (not_found_handling: "404-page" in wrangler.jsonc).
export const trailingSlash = 'never';

// Everything the layout shows is fixed here instead of derived from the URL, because this
// HTML is hydrated at arbitrary URLs such as /a/b/c/ and must render the same everywhere.
export const load: PageLoad = () => ({
	title: 'Page not found',
	breadcrumbs: [{ label: 'Page not found' }],
	noindex: true
});
