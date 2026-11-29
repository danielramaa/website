<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>danielramaa</title>
</svelte:head>

<main class="mx-auto max-w-2xl px-6 py-16">
	<h1 class="text-4xl font-bold tracking-tight">Hi, I'm Daniel Rama.</h1>
	<p class="mt-4 text-lg text-muted-foreground">This site is being migrated to SvelteKit.</p>
	<div class="mt-6 flex flex-wrap gap-3">
		<Button href="https://github.com/danielramaa" target="_blank" rel="noopener noreferrer">GitHub</Button>
		<Button href="https://www.linkedin.com/in/danielramaa/" target="_blank" rel="noopener noreferrer" variant="outline">LinkedIn</Button>
	</div>
</main>
