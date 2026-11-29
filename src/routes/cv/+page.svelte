<script lang="ts">
	import Download from '@lucide/svelte/icons/download';
	import ExternalLink from '@lucide/svelte/icons/external-link';
	import { Button } from '#lib/components/ui/button/index.js';
	import { CV_DOWNLOAD_NAME, CV_URL } from '#lib/data/links.js';
</script>

<div class="flex flex-wrap items-center justify-between gap-4">
	<h1 class="text-4xl font-bold tracking-tight">My CV</h1>
	<div class="flex flex-wrap gap-3">
		<Button href={CV_URL} target="_blank" rel="noopener" variant="outline">
			<ExternalLink aria-hidden="true" />
			Open in new tab
		</Button>
		<Button href={CV_URL} download={CV_DOWNLOAD_NAME}>
			<Download aria-hidden="true" />
			Download PDF
		</Button>
	</div>
</div>

<!--
	Embedded PDF only from sm up: below that (Chrome Android, iOS) embedded PDFs work badly,
	so small screens get just the two buttons above.
	The content inside <object> is shown by browsers that cannot embed PDFs.
-->
<object
	data={CV_URL}
	type="application/pdf"
	title="CV of Daniel Rama (PDF)"
	class="mt-8 hidden h-[85vh] w-full rounded-lg border sm:block"
>
	<div class="p-6 text-muted-foreground">
		<p>Your browser can't display the PDF here.</p>
		<p class="mt-2">
			<a href={CV_URL} target="_blank" rel="noopener" class="text-foreground underline underline-offset-4"
				>Open it in a new tab</a
			>
			or
			<a href={CV_URL} download={CV_DOWNLOAD_NAME} class="text-foreground underline underline-offset-4"
				>download it</a
			>.
		</p>
	</div>
</object>
