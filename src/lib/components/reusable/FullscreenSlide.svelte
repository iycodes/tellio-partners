<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { pushState } from '$app/navigation';
	import { page } from '$app/state';
	import { portal } from '$lib/actions/portal';
	import {
		claimCurrentPopstate,
		isCurrentPopstateClaimedByOther,
		pushOverlay,
		removeOverlay,
		scheduleProgrammaticPop,
		shouldIgnoreOverlayPopstate,
		topOverlay
	} from '$lib/utils/overlay-history';

	type Direction = 'right' | 'left' | 'up' | 'down';

	let {
		open = $bindable(false),
		from = 'right',
		distance = 420,
		durationIn = 300,
		durationOut = 250,
		zIndex = 500,
		panelClass = '',
		contentClass = 'h-full overflow-y-auto',
		captureBack = true,
		onClose,
		onClosed,
		children
	}: {
		open?: boolean;
		from?: Direction;
		distance?: number;
		durationIn?: number;
		durationOut?: number;
		zIndex?: number;
		panelClass?: string;
		contentClass?: string;
		captureBack?: boolean;
		onClose?: () => void;
		onClosed?: () => void;
		children?: Snippet;
	} = $props();

	const historyId = `sfs-${Math.random().toString(36).slice(2)}`;
	let hasHistoryEntry = false;
	let closingFromPop = false;
	let skipNextTransition = $state(false);

	function closeNow() {
		if (!open) return;
		open = false;
		onClose?.();
	}

	const flyIn = $derived.by(() => {
		const base = { duration: skipNextTransition ? 0 : durationIn };
		if (from === 'right') return { ...base, x: distance };
		if (from === 'left') return { ...base, x: -distance };
		if (from === 'up') return { ...base, y: -distance };
		return { ...base, y: distance };
	});

	const flyOut = $derived.by(() => {
		const base = { duration: skipNextTransition ? 0 : durationOut };
		if (from === 'right') return { ...base, x: distance };
		if (from === 'left') return { ...base, x: -distance };
		if (from === 'up') return { ...base, y: -distance };
		return { ...base, y: distance };
	});

	function onPopState(event: PopStateEvent) {
		if (!captureBack) return;
		if (shouldIgnoreOverlayPopstate()) return;
		if (isCurrentPopstateClaimedByOther(historyId)) return;
		if (!open) return;
		if (topOverlay() !== historyId) return;

		claimCurrentPopstate(historyId);
		const hasUAVisualTransition =
			'hasUAVisualTransition' in event &&
			Boolean((event as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition);
		skipNextTransition = hasUAVisualTransition;
		closingFromPop = true;
		closeNow();
		if (hasUAVisualTransition) {
			requestAnimationFrame(() => {
				skipNextTransition = false;
			});
		}
	}

	onMount(() => {
		window.addEventListener('popstate', onPopState);
		return () => {
			removeOverlay(historyId);
			window.removeEventListener('popstate', onPopState);
		};
	});

	$effect(() => {
		if (!captureBack || typeof history === 'undefined') return;

		if (open && !hasHistoryEntry) {
			const baseState =
				page.state && typeof page.state === 'object' ? { ...(page.state as App.PageState) } : {};
			pushOverlay(historyId);
			pushState(window.location.href, baseState);
			hasHistoryEntry = true;
		}

		if (!open && hasHistoryEntry) {
			if (!closingFromPop) {
				if (topOverlay() === historyId) {
					removeOverlay(historyId);
				}
				scheduleProgrammaticPop();
				history.back();
			} else {
				removeOverlay(historyId);
			}
			hasHistoryEntry = false;
			closingFromPop = false;
		}
	});
</script>

{#if open}
	<div use:portal class="fixed inset-0 h-dvh" style={`z-index: ${zIndex}`}>
		<div
			class={`fixed inset-0 h-dvh overflow-hidden ${panelClass}`}
			role="dialog"
			aria-modal="true"
			tabindex="-1"
			in:fly={flyIn}
			out:fly={flyOut}
			onoutroend={() => onClosed?.()}
		>
			<div class={contentClass}>
				{#if children}
					{@render children()}
				{/if}
			</div>
		</div>
	</div>
{/if}
