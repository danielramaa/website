<script lang="ts">
	import IconLink from '#lib/components/icon-link.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { AFFILIATIONS, CONTACT_LINKS, SOCIAL_LINKS } from '#lib/data/links.js';
</script>

<div class="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
	<div class="flex shrink-0 flex-col items-center gap-3 self-start sm:self-auto">
		<!-- Main above-the-fold image: loaded eagerly with high priority (never lazy).
		     Shown at 128px (size-32): 1x, 2x and 3x widths, converted to avif/webp at build time. -->
		<enhanced:img
			src="#lib/assets/profile.webp?w=384;256;128"
			alt="Daniel Rama smiling, wearing a grey sweatshirt, outdoors in front of green trees and a white building"
			sizes="128px"
			loading="eager"
			fetchpriority="high"
			class="size-32 rounded-full object-cover ring-1 ring-border"
		/>
		<ul class="flex gap-2">
			{#each AFFILIATIONS as { label, href, logo, bg } (href)}
				<li>
					<a
						{href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={label}
						title={label}
						class={[
							'flex size-9 items-center justify-center overflow-hidden rounded-full ring-1 ring-border transition-transform hover:scale-110',
							bg
						]}
					>
						<img src={logo} alt="" width="24" height="24" class="size-6 object-contain" />
					</a>
				</li>
			{/each}
		</ul>
	</div>

	<div>
		<h1 class="text-4xl font-bold tracking-tight">Hi, I'm Daniel Rama.</h1>
		<p class="mt-4 text-lg text-muted-foreground">
			Informatics and Computing Engineering student at FEUP, Porto.
		</p>
		<div class="mt-5 flex flex-wrap gap-3">
			<Button href="/cv/">View CV</Button>
			<Button href="/projects/" variant="outline">Projects</Button>
		</div>
	</div>
</div>

<section class="mt-12" aria-labelledby="socials">
	<h2 id="socials" class="text-2xl font-bold tracking-tight">Socials</h2>
	<ul class="mt-4 flex flex-wrap gap-3">
		{#each SOCIAL_LINKS as link (link.href)}
			<li><IconLink {...link} /></li>
		{/each}
	</ul>
</section>

<!-- "About me" (src/content/intro.mdx) is ported in the next step -->

<section class="mt-12 scroll-mt-8" aria-labelledby="contact">
	<h2 id="contact" class="text-2xl font-bold tracking-tight">Contact me</h2>
	<ul class="mt-4 flex flex-wrap gap-3">
		{#each CONTACT_LINKS as link (link.href)}
			<li><IconLink {...link} /></li>
		{/each}
	</ul>
</section>
