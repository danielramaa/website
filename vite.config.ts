import { enhancedImages } from '@sveltejs/enhanced-img';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// Fixed at build time (like the Astro site), so prerendered HTML and hydration always agree
	define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
	plugins: [
		enhancedImages(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			// Absolute asset URLs (/_app/...), so 404.html also works when the Worker serves it at a nested path like /a/b/c/
			paths: { relative: false }
		})
	]
});
