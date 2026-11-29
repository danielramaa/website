<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { crumbsFromPath } from '#lib/breadcrumbs.js';
	import SiteBreadcrumbs from '#lib/components/site-breadcrumbs.svelte';
	import SiteFooter from '#lib/components/site-footer.svelte';
	import SiteHeader from '#lib/components/site-header.svelte';
	import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '#lib/site.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Errors during client-side navigation (+error.svelte) get the same metadata as the static 404 page,
	// instead of a title and breadcrumbs derived from the invalid URL
	const errorLabel = $derived(page.status === 404 ? 'Page not found' : 'Error');

	// Each route sets these in its +page.ts load; they update on client-side navigation too
	const title = $derived(page.error ? errorLabel : (page.data.title ?? DEFAULT_TITLE));
	const description = $derived(page.data.description ?? DEFAULT_DESCRIPTION);
	const noindex = $derived(page.error ? true : (page.data.noindex ?? false));
	// Breadcrumbs on every page except home (empty trail)
	const trail = $derived(
		page.error ? [{ label: errorLabel }] : (page.data.breadcrumbs ?? crumbsFromPath(page.url.pathname))
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<div class="flex min-h-svh flex-col">
	<SiteHeader />
	<main class={['mx-auto w-full flex-1 px-6 py-16', page.data.wide ? 'max-w-4xl' : 'max-w-2xl']}>
		{#if trail.length > 0}
			<SiteBreadcrumbs items={trail} />
		{/if}
		{@render children()}
	</main>
	<SiteFooter />
</div>
