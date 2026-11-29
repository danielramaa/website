<script lang="ts">
	import { page } from '$app/state';
	import NotFound from '#lib/components/not-found.svelte';
</script>

<!-- Shown for errors during client-side navigation (e.g. a link to a route that does not exist).
     Direct requests to unknown URLs get the static 404.html instead (routes/404). -->
{#if page.status === 404}
	<NotFound />
{:else}
	<h1 class="text-4xl font-bold tracking-tight">{page.status}</h1>
	<p class="mt-4 text-muted-foreground">{page.error?.message ?? 'Something went wrong.'}</p>
{/if}
