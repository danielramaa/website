<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import SiteFooter from '#lib/components/site-footer.svelte';
	import SiteHeader from '#lib/components/site-header.svelte';
	import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '#lib/site.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Each route sets these in its +page.ts load; they update on client-side navigation too
	const title = $derived(page.data.title ?? DEFAULT_TITLE);
	const description = $derived(page.data.description ?? DEFAULT_DESCRIPTION);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
</svelte:head>

<div class="flex min-h-svh flex-col">
	<SiteHeader />
	<main class={['mx-auto w-full flex-1 px-6 py-16', page.data.wide ? 'max-w-4xl' : 'max-w-2xl']}>
		{@render children()}
	</main>
	<SiteFooter />
</div>
