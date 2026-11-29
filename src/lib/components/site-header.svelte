<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import { NAVBAR_LINKS } from '#lib/data/links.js';
	import { SITE_NAME } from '#lib/site.js';
	import { isExternal } from '#lib/url.js';
	import MobileNav from './mobile-nav.svelte';
	import { PAGE_LINKS } from './nav-links.js';
</script>

<header class="border-b bg-card">
	<nav aria-label="Main" class="mx-auto flex max-w-5xl items-center gap-x-6 px-6 py-3">
		<a href="/" class="shrink-0 text-xl font-semibold tracking-tight">{SITE_NAME}</a>

		<!-- sm and up: page links on the left, socials on the right -->
		<ul class="hidden items-center gap-1 sm:flex">
			{#each PAGE_LINKS as { href, label } (href)}
				<li>
					<Button
						{href}
						variant="ghost"
						size="sm"
						aria-current={page.url.pathname === href ? 'page' : undefined}
						class="text-muted-foreground aria-[current=page]:text-foreground"
					>
						{label}
					</Button>
				</li>
			{/each}
		</ul>

		<ul class="ml-auto hidden items-center gap-1 sm:flex">
			{#each NAVBAR_LINKS as { label, href, icon: Icon } (href)}
				<li>
					<Button
						{href}
						variant="ghost"
						size="sm"
						aria-label={label}
						target={isExternal(href) ? '_blank' : undefined}
						rel={isExternal(href) ? 'noopener noreferrer' : undefined}
						class="text-muted-foreground hover:text-foreground"
					>
						<Icon aria-hidden="true" />
						<!-- Labels only from md: at sm the full row would not fit -->
						<span class="hidden md:inline">{label}</span>
					</Button>
				</li>
			{/each}
		</ul>

		<!-- Below sm: a single menu button that opens a sheet -->
		<div class="ml-auto sm:hidden">
			<MobileNav />
		</div>
	</nav>
</header>
