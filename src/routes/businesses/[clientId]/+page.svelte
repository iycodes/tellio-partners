<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		businessStage,
		commissionLabel,
		commissionStatusClass,
		compactMoney,
		dateLabel,
		initials,
		money
	} from '$lib/format';

	let { data } = $props();
</script>

<svelte:head><title>{data.business.client_name} | Tellio Partners</title></svelte:head>

<div class="mb-5 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
	<div class="flex items-center gap-4">
		<div
			class="grid h-16 w-16 flex-none place-items-center rounded-3xl bg-partner-primary font-headline text-xl font-black text-white"
		>
			{initials(data.business.client_name)}
		</div>
		<div>
			<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">
				Business detail
			</p>
			<h1 class="m-0 font-headline text-[clamp(34px,4vw,52px)] leading-none tracking-[-0.058em]">
				{data.business.client_name}
			</h1>
			<p class="mt-2 text-sm font-bold text-partner-muted">
				{data.business.client_category} • Referred by {data.business.referral_code ??
					'partner code'} • {businessStage(data.business)}
			</p>
		</div>
	</div>
	<a class="partner-button-ghost no-underline" href={resolve('/businesses')}>Back to businesses</a>
</div>

<div class="mb-[18px] grid grid-cols-4 gap-3.5 max-md:grid-cols-1">
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Trial status</span>
		<div class="mt-[18px] font-headline text-[28px] font-bold tracking-[-0.05em]">
			{data.business.trial_end ? dateLabel(data.business.trial_end) : businessStage(data.business)}
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Current plan</span>
		<div class="mt-[18px] font-headline text-[28px] font-bold tracking-[-0.05em]">
			{data.business.plan || 'Free'}
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Reviews</span>
		<div class="mt-[18px] font-headline text-[28px] font-bold tracking-[-0.05em]">
			{data.business.review_count}
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Commission</span>
		<div
			class="mt-[18px] font-headline text-[28px] font-bold tracking-[-0.05em] text-partner-primary-dark"
		>
			{compactMoney(data.business.commission_amount)}
		</div>
	</div>
</div>

<div class="grid grid-cols-[minmax(0,1fr)_360px] gap-[18px] max-[1100px]:grid-cols-1">
	<section class="partner-panel">
		<div class="border-b border-partner-line px-5 py-[18px]">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Referral journey</h2>
			<p class="mt-1 text-xs font-bold text-partner-muted">
				Transparent progress from referral to commission payout.
			</p>
		</div>
		<div class="grid gap-3 p-5">
			<div class="rounded-[18px] border border-partner-line bg-[#fbfdfb] p-3.5">
				<strong class="block text-sm font-black">Attributed</strong>
				<span class="mt-1 block text-xs font-bold text-partner-muted"
					>{dateLabel(data.business.attributed_at)} • Business connected to {data.business
						.referral_code ?? 'your partner account'}.</span
				>
			</div>
			<div class="rounded-[18px] border border-partner-line bg-[#fbfdfb] p-3.5">
				<strong class="block text-sm font-black">Signed up</strong>
				<span class="mt-1 block text-xs font-bold text-partner-muted"
					>{dateLabel(data.business.client_created_at)} • Business account created.</span
				>
			</div>
			<div class="rounded-[18px] border border-partner-line bg-[#fbfdfb] p-3.5">
				<strong class="block text-sm font-black">Payment state</strong>
				<span class="mt-1 block text-xs font-bold text-partner-muted"
					>{data.business.subscription_status ?? 'No paid subscription yet'} • First paid at {dateLabel(
						data.business.first_paid_at
					)}.</span
				>
			</div>
			<div class="rounded-[18px] border border-partner-line bg-[#fbfdfb] p-3.5">
				<strong class="block text-sm font-black">Commission status</strong>
				<span class="mt-1 block text-xs font-bold text-partner-muted"
					>{commissionLabel(data.business.commission_status)} at {data.business
						.commission_percent_snapshot}% partner commission.</span
				>
			</div>
		</div>
	</section>

	<aside class="grid gap-3.5">
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Contact</h2>
			<div class="mt-4 grid gap-3 text-sm font-bold">
				<span>{data.business.client_email ?? 'No email on file'}</span>
				<span>{data.business.client_phone ?? 'No phone on file'}</span>
				<span>{data.business.client_category}</span>
			</div>
		</section>
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Current status</h2>
			<div class="mt-4 flex flex-wrap gap-2">
				<span class="status-pill status-info">{businessStage(data.business)}</span>
				<span class={`status-pill ${commissionStatusClass(data.business.commission_status)}`}
					>{commissionLabel(data.business.commission_status)}</span
				>
			</div>
		</section>
	</aside>
</div>

<section class="partner-panel mt-[18px]">
	<div class="border-b border-partner-line px-5 py-[18px]">
		<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Commission history</h2>
		<p class="mt-1 text-xs font-bold text-partner-muted">
			Paid subscription events tied to this referral.
		</p>
	</div>
	<div>
		{#each data.commissions as commission (commission.id)}
			<div
				class="grid grid-cols-[minmax(220px,1fr)_140px_140px_120px_140px] items-center gap-3.5 border-b border-partner-line px-5 py-[17px] last:border-b-0 max-[900px]:grid-cols-1"
			>
				<div>
					<strong class="block text-sm font-black">{commission.payment_reference}</strong>
					<span class="mt-1 block text-xs font-bold text-partner-muted"
						>{commission.provider} • {dateLabel(commission.created_at)}</span
					>
				</div>
				<div class="font-headline text-sm font-bold">
					{money(commission.amount_paid, commission.currency)}
				</div>
				<div class="font-headline text-sm font-bold text-partner-primary-dark">
					{money(commission.commission_amount, commission.currency)}
				</div>
				<div class="text-xs font-black text-partner-muted">{commission.commission_percent}%</div>
				<span class={`status-pill ${commissionStatusClass(commission.status)}`}
					>{commissionLabel(commission.status)}</span
				>
			</div>
		{:else}
			<div class="px-5 py-10 text-sm font-bold text-partner-muted">
				No commission events for this business yet.
			</div>
		{/each}
	</div>
</section>
