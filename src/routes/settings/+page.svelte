<script lang="ts">
	import { resolve } from '$app/paths';

	let { data, form } = $props();
	const partner = $derived(form?.partner ?? data.partner);
</script>

<svelte:head><title>Settings | Tellio Partners</title></svelte:head>

<div class="mb-5">
	<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">Settings</p>
	<h1
		class="m-0 max-w-[760px] font-headline text-[clamp(34px,4vw,52px)] leading-none tracking-[-0.058em]"
	>
		Manage your partner profile.
	</h1>
	<p class="mt-3.5 max-w-[620px] text-[15px] font-semibold leading-7 text-partner-muted">
		Keep your partner contact information current. Tellio manages payout details directly in V1.
	</p>
</div>

<div class="grid grid-cols-[minmax(0,1fr)_340px] gap-[18px] max-[900px]:grid-cols-1">
	<section class="partner-panel">
		<div class="border-b border-partner-line px-5 py-[18px]">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Profile</h2>
			<p class="mt-1 text-xs font-bold text-partner-muted">
				Visible partner identity and contact details.
			</p>
		</div>
		{#if form?.message}
			<div
				class="mx-5 mt-5 rounded-2xl border border-partner-primary/15 bg-partner-primary-soft p-3 text-sm font-bold text-partner-primary-dark"
			>
				{form.message}
			</div>
		{/if}
		<form class="grid gap-4 p-5" method="POST" action="?/updateProfile">
			<label class="grid gap-2 text-xs font-black text-partner-muted"
				>Name
				<input
					class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
					name="name"
					value={partner?.name ?? ''}
					required
				/>
			</label>
			<label class="grid gap-2 text-xs font-black text-partner-muted"
				>Email
				<input
					class="rounded-2xl border border-partner-line bg-[#f1f1ed] p-3.5 text-base font-bold text-partner-muted outline-0"
					value={partner?.email ?? ''}
					disabled
				/>
			</label>
			<label class="grid gap-2 text-xs font-black text-partner-muted"
				>Phone
				<input
					class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
					name="phone"
					value={partner?.phone ?? ''}
				/>
			</label>
			<div>
				<button class="partner-button-primary" type="submit">Save profile</button>
			</div>
		</form>
	</section>

	<aside class="grid content-start gap-3.5">
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Partner status</h2>
			<div class="mt-4 flex flex-wrap gap-2">
				<span class="status-pill status-paid">{partner?.status ?? 'active'}</span>
				<span class="status-pill status-info"
					>{partner?.defaultCommissionPercent ?? 0}% default commission</span
				>
			</div>
		</section>
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Authentication</h2>
			<p class="my-4 text-xs font-bold leading-5 text-partner-muted">
				This app stores partner-session tokens as host-only cookies and calls Tellio APIs from its
				backend.
			</p>
			<a class="partner-button-ghost w-full no-underline" href={resolve('/logout')}>Sign out</a>
		</section>
	</aside>
</div>
