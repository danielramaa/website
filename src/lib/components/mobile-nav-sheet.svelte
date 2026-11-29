<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { NAVBAR_LINKS } from '#lib/data/links.js';
	import { isExternal } from '#lib/url.js';
	import { PAGE_LINKS } from './nav-links.js';

	let {
		open = $bindable(false),
		returnFocusTo = null
	}: { open?: boolean; returnFocusTo?: HTMLElement | null } = $props();

	function close() {
		open = false;
	}
</script>

<Sheet.Root bind:open>
	<Sheet.Content
		side="right"
		class="sm:hidden"
		onCloseAutoFocus={(event) => {
			// The trigger lives outside the sheet component, so return focus to it explicitly
			event.preventDefault();
			returnFocusTo?.focus();
		}}
	>
		<Sheet.Header>
			<Sheet.Title>Menu</Sheet.Title>
			<Sheet.Description class="sr-only">Site navigation and social links</Sheet.Description>
		</Sheet.Header>

		<nav aria-label="Mobile" class="flex flex-col gap-6 px-4">
			<ul class="flex flex-col gap-1">
				{#each PAGE_LINKS as { href, label } (href)}
					<li>
						<Button
							{href}
							variant="ghost"
							aria-current={page.url.pathname === href ? 'page' : undefined}
							class="w-full justify-start text-base text-muted-foreground aria-[current=page]:text-foreground"
							onclick={close}
						>
							{label}
						</Button>
					</li>
				{/each}
			</ul>

			<ul class="flex flex-col gap-1 border-t pt-4">
				{#each NAVBAR_LINKS as { label, href, icon: Icon } (href)}
					<li>
						<Button
							{href}
							variant="ghost"
							target={isExternal(href) ? '_blank' : undefined}
							rel={isExternal(href) ? 'noopener noreferrer' : undefined}
							class="w-full justify-start text-muted-foreground"
							onclick={close}
						>
							<Icon aria-hidden="true" />
							{label}
						</Button>
					</li>
				{/each}
			</ul>
		</nav>
	</Sheet.Content>
</Sheet.Root>
