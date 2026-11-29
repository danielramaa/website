export interface Crumb {
	label: string;
	/** Omit for the current page (rendered as plain text). */
	href?: string;
}

/** Labels that title-casing the URL segment would get wrong. */
export const CRUMB_LABELS: Record<string, string> = { cv: 'CV', '404': 'Page not found' };

/**
 * Breadcrumb trail after "Home", built from the URL: /projects/ -> [{ label: 'Projects', href: '/projects/' }].
 * The home page gets an empty trail (no breadcrumbs). Pages can override it with `breadcrumbs` in their load.
 */
export function crumbsFromPath(pathname: string): Crumb[] {
	const segments = pathname.split('/').filter(Boolean);
	return segments.map((segment, i) => ({
		label: CRUMB_LABELS[segment] ?? segment.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
		href: `/${segments.slice(0, i + 1).join('/')}/`
	}));
}
