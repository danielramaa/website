<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { NAVBAR_LINKS } from '#lib/data/links.js';
	import { DEFAULT_TITLE } from '#lib/site.js';
	import { isExternal } from '#lib/url.js';
</script>

<svelte:head>
	<title>{DEFAULT_TITLE}</title>
</svelte:head>

<main class="mx-auto max-w-2xl px-6 py-16">
	<h1 class="text-4xl font-bold tracking-tight">Hi, I'm Daniel Rama.</h1>
	<p class="mt-4 text-lg text-muted-foreground">This site is being migrated to SvelteKit.</p>
	<ul class="mt-6 flex flex-wrap gap-3">
		{#each NAVBAR_LINKS as { label, href, icon: Icon } (href)}
			<li>
				<Button
					{href}
					variant="outline"
					target={isExternal(href) ? '_blank' : undefined}
					rel={isExternal(href) ? 'noopener noreferrer' : undefined}
				>
					<Icon aria-hidden="true" />
					{label}
				</Button>
			</li>
		{/each}
	</ul>
</main>
