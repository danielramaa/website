// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { Crumb } from './lib/breadcrumbs';

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		/** Per-page metadata returned by each route's +page.ts load and read by the root layout. */
		interface PageData {
			/** <title>; defaults to DEFAULT_TITLE in #lib/site */
			title?: string;
			/** <meta name="description">; defaults to DEFAULT_DESCRIPTION in #lib/site */
			description?: string;
			/** Wider content column (max-w-4xl instead of max-w-2xl), e.g. for the embedded CV */
			wide?: boolean;
			/** Overrides the breadcrumb trail after "Home" (otherwise built from the URL) */
			breadcrumbs?: Crumb[];
			/** Adds <meta name="robots" content="noindex"> (error pages) */
			noindex?: boolean;
		}
		// interface PageState {}
		// interface Platform {}
	}

	/** Year of the build, injected by Vite (see vite.config.ts); used in the footer copyright. */
	const __BUILD_YEAR__: number;
}

export {};
