<script lang="ts">
	import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
	import type { Crumb } from '#lib/breadcrumbs.js';

	/** Trail after "Home"; the last item is the current page. */
	let { items }: { items: Crumb[] } = $props();

	const crumbs = $derived<Crumb[]>([{ label: 'Home', href: '/' }, ...items]);
</script>

<Breadcrumb.Root class="mb-8">
	<Breadcrumb.List>
		{#each crumbs as { label, href }, i (`${i}-${label}`)}
			{#if i > 0}
				<Breadcrumb.Separator />
			{/if}
			<Breadcrumb.Item>
				{#if href && i < crumbs.length - 1}
					<Breadcrumb.Link {href}>{label}</Breadcrumb.Link>
				{:else}
					<Breadcrumb.Page>{label}</Breadcrumb.Page>
				{/if}
			</Breadcrumb.Item>
		{/each}
	</Breadcrumb.List>
</Breadcrumb.Root>
