<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import type { IconLinkData } from '#lib/data/links.js';
	import { isExternal } from '#lib/url.js';

	let { label, href, icon: Icon }: IconLinkData = $props();
</script>

<Button
	{href}
	variant="outline"
	target={isExternal(href) ? '_blank' : undefined}
	rel={isExternal(href) ? 'noopener noreferrer' : undefined}
>
	<Icon aria-hidden="true" />
	{label}
</Button>
