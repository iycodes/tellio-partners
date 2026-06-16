<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		businessStage,
		commissionLabel,
		commissionStatusClass,
		countLabel,
		dateLabel,
		initials
	} from '$lib/format';

	let { data } = $props();

	const filters = [
		{ value: 'all', label: 'All' },
		{ value: 'trial', label: 'Trial' },
		{ value: 'paid', label: 'Paying' },
		{ value: 'free', label: 'Free' },
		{ value: 'cancelled', label: 'Inactive' }
	];
</script>

<svelte:head><title>Referred Businesses | Tellio Partners</title></svelte:head>

<div class="mb-5 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
	<div>
		<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">
			Referred businesses
		</p>
		<h1
			class="m-0 max-w-[820px] font-headline text-[clamp(34px,4vw,52px)] leading-none tracking-[-0.058em]"
		>
			Follow every business from referral to commission.
		</h1>
		<p class="mt-3.5 max-w-[640px] text-[15px] font-semibold leading-7 text-partner-muted">
			Track trial state, payment progress, commission status, and the next action for every business
			attached to your partner code.
		</p>
	</div>
	<a class="partner-button-primary no-underline" href={resolve('/referrals')}>Submit lead</a>
</div>

<form class="partner-panel mb-[18px] p-4" method="GET">
	<div class="grid grid-cols-[minmax(0,1fr)_auto] gap-3 max-md:grid-cols-1">
		<input
			class="w-full rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
			type="search"
			name="search"
			value={data.search}
			placeholder="Search business name, category, plan, or status"
		/>
		<button class="partner-button-primary" type="submit">Search</button>
	</div>
	<div class="mt-3 flex flex-wrap gap-2">
		{#each filters as filter (filter.value)}
			<a
				class={[
					'rounded-full border px-3 py-3 text-[13px] font-black no-underline',
					data.status === filter.value
						? 'border-partner-primary/20 bg-partner-primary text-white'
						: 'border-partner-line bg-white text-partner-muted'
				]}
				href={resolve(
					`/businesses?status=${filter.value}${data.search ? `&search=${encodeURIComponent(data.search)}` : ''}`
				)}
			>
				{filter.label}
			</a>
		{/each}
	</div>
</form>

<section class="partner-panel">
	<div class="flex items-start justify-between gap-4 border-b border-partner-line px-5 py-[18px]">
		<div>
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Referral progress</h2>
			<p class="mt-1 text-xs font-bold text-partner-muted">
				Journey: referred, trial, paid, commission.
			</p>
		</div>
		<span class="partner-button-ghost cursor-default"
			>{countLabel(data.businesses.length, 'business', 'businesses')} shown</span
		>
	</div>

	<div
		class="hidden grid-cols-[minmax(220px,1fr)_130px_120px_150px_140px_110px] gap-3.5 border-b border-partner-line px-5 py-3 text-[11px] font-black uppercase tracking-[0.12em] text-partner-muted min-[1101px]:grid"
	>
		<span>Business</span><span>Stage</span><span>Plan</span><span>Commission</span><span
			>Attributed</span
		><span></span>
	</div>

	<div>
		{#each data.businesses as business (business.client_id)}
			<a
				class="grid grid-cols-[minmax(220px,1fr)_130px_120px_150px_140px_110px] items-center gap-3.5 border-b border-partner-line px-5 py-[17px] text-partner-text no-underline last:border-b-0 max-[1100px]:grid-cols-1"
				href={resolve(`/businesses/${business.client_id}`)}
			>
				<div class="flex min-w-0 items-center gap-3">
					<span
						class="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-partner-primary font-black text-white"
						>{initials(business.client_name)}</span
					>
					<span class="min-w-0">
						<strong class="block truncate text-sm font-black">{business.client_name}</strong>
						<span class="mt-1 block text-xs font-extrabold text-partner-muted"
							>{business.client_category} • {countLabel(business.review_count, 'review')}</span
						>
					</span>
				</div>
				<div>
					<span class="hidden text-xs font-bold text-partner-muted max-[1100px]:block">Stage</span
					><span class="status-pill status-info">{businessStage(business)}</span>
				</div>
				<div>
					<span class="hidden text-xs font-bold text-partner-muted max-[1100px]:block">Plan</span
					><span class="status-pill status-paid">{business.plan || 'Free'}</span>
				</div>
				<div>
					<span class="hidden text-xs font-bold text-partner-muted max-[1100px]:block"
						>Commission</span
					>
					<span class={`status-pill ${commissionStatusClass(business.commission_status)}`}
						>{commissionLabel(business.commission_status)}</span
					>
				</div>
				<div class="text-xs font-extrabold text-partner-muted">
					<span class="hidden text-xs font-bold text-partner-muted max-[1100px]:block"
						>Attributed</span
					>{dateLabel(business.attributed_at)}
				</div>
				<div class="text-right text-xs font-black text-partner-primary-dark max-[1100px]:text-left">
					Open
				</div>
			</a>
		{:else}
			<div class="px-5 py-10 text-sm font-bold text-partner-muted">
				No businesses match this view.
			</div>
		{/each}
	</div>
</section>
