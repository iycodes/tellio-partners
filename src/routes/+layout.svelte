<script lang="ts">
	import { page } from '$app/state';
	import AppShell from '$lib/components/AppShell.svelte';
	import './layout.css';
	import favicon from '$lib/assets/emblem.svg';

	let { data, children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{#if data.partner}
	<AppShell partner={data.partner} pathname={page.url.pathname}>
		{@render children()}
	</AppShell>
{:else}
	{@render children()}
{/if}
