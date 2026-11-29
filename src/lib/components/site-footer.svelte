<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { NAVBAR_LINKS } from '#lib/data/links.js';
	import { SITE_NAME } from '#lib/site.js';
	import { isExternal } from '#lib/url.js';
</script>

<footer class="border-t bg-card">
	<div
		class="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-6 text-sm text-muted-foreground sm:flex-row"
	>
		<a href="/" class="font-semibold text-foreground">{SITE_NAME}</a>
		<p>© {__BUILD_YEAR__} Daniel Rama. All rights reserved.</p>
		<ul class="flex items-center gap-1 sm:ml-auto">
			{#each NAVBAR_LINKS as { label, href, icon: Icon } (href)}
				<li>
					<Button
						{href}
						variant="ghost"
						size="icon-sm"
						aria-label={label}
						title={label}
						target={isExternal(href) ? '_blank' : undefined}
						rel={isExternal(href) ? 'noopener noreferrer' : undefined}
						class="text-muted-foreground hover:text-foreground"
					>
						<Icon aria-hidden="true" />
					</Button>
				</li>
			{/each}
		</ul>
	</div>
</footer>
