<script lang="ts">
	import Menu from '@lucide/svelte/icons/menu';
	import { Button } from '#lib/components/ui/button/index.js';

	type MenuSheetComponent = typeof import('./mobile-nav-sheet.svelte').default;

	let open = $state(false);
	let trigger = $state<HTMLElement | null>(null);
	let MenuSheet = $state<MenuSheetComponent | null>(null);

	// The sheet (a Bits UI dialog) is a separate chunk, only downloaded when the menu is about to be
	// used: on hover/focus/touch of the button (below sm only, where the button is visible) or on click.
	let loading: Promise<void> | undefined;
	function preload() {
		loading ??= import('./mobile-nav-sheet.svelte').then((module) => {
			MenuSheet = module.default;
		});
		return loading;
	}

	async function openMenu() {
		await preload();
		open = true;
	}
</script>

<Button
	bind:ref={trigger}
	variant="ghost"
	size="icon"
	aria-label="Open menu"
	aria-haspopup="dialog"
	aria-expanded={open}
	onpointerenter={preload}
	onfocus={preload}
	onclick={openMenu}
>
	<Menu aria-hidden="true" />
</Button>

{#if MenuSheet}
	<MenuSheet bind:open returnFocusTo={trigger} />
{/if}
