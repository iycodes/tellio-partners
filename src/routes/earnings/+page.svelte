<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		commissionBusinessName,
		commissionLabel,
		commissionStatusClass,
		dateLabel,
		money
	} from '$lib/format';

	let { data } = $props();

	const statuses = [
		{ value: 'all', label: 'All statuses' },
		{ value: 'pending', label: 'Pending' },
		{ value: 'payable', label: 'Ready' },
		{ value: 'paid', label: 'Paid' },
		{ value: 'void', label: 'Void' }
	];
</script>

<svelte:head><title>Earnings | Tellio Partners</title></svelte:head>

<div class="mb-5 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
	<div>
		<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">Earnings</p>
		<h1
			class="m-0 max-w-[820px] font-headline text-[clamp(34px,4vw,52px)] leading-none tracking-[-0.058em]"
		>
			Know exactly what is earned, pending, and paid.
		</h1>
		<p class="mt-3.5 max-w-[640px] text-[15px] font-semibold leading-7 text-partner-muted">
			Track commission events by business, plan, payment reference, status, created date, and payout
			date.
		</p>
	</div>
</div>

<div class="mb-[18px] grid grid-cols-4 gap-3.5 max-md:grid-cols-1">
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Total earned</span>
		<div class="mt-[18px] font-headline text-[34px] tracking-[-0.05em]">
			{money(data.summary.totalCommissionEarned)}
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Pending</span>
		<div class="mt-[18px] font-headline text-[34px] tracking-[-0.05em] text-[#8a6413]">
			{money(data.summary.pendingCommission)}
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Ready for payout</span>
		<div class="mt-[18px] font-headline text-[34px] tracking-[-0.05em] text-partner-primary-dark">
			{money(data.summary.payableCommission)}
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Paid</span>
		<div class="mt-[18px] font-headline text-[34px] tracking-[-0.05em] text-partner-primary-dark">
			{money(data.summary.paidCommission)}
		</div>
	</div>
</div>

<section class="partner-panel">
	<div
		class="flex items-start justify-between gap-4 border-b border-partner-line px-5 py-[18px] max-md:flex-col"
	>
		<div>
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Commission events</h2>
			<p class="mt-1 text-xs font-bold text-partner-muted">
				Finance-friendly view of every commission tied to your referrals.
			</p>
		</div>
		<div class="flex flex-wrap gap-2">
			{#each statuses as status (status.value)}
				<a
					class={[
						'rounded-full border px-3 py-2.5 text-[13px] font-extrabold no-underline',
						data.status === status.value
							? 'border-partner-primary/20 bg-partner-primary text-white'
							: 'border-partner-line bg-white text-partner-text'
					]}
					href={resolve(`/earnings?status=${status.value}`)}
				>
					{status.label}
				</a>
			{/each}
		</div>
	</div>

	<div
		class="hidden grid-cols-[minmax(220px,1fr)_120px_120px_96px_130px_116px_110px] gap-3.5 border-b border-partner-line px-5 py-3 text-[11px] font-black uppercase tracking-[0.12em] text-partner-muted min-[1101px]:grid"
	>
		<span>Business</span><span>Paid</span><span>Commission</span><span>Rate</span><span
			>Reference</span
		><span>Created</span><span>Status</span>
	</div>

	{#each data.commissions as commission (commission.id)}
		<div
			class="grid grid-cols-[minmax(220px,1fr)_120px_120px_96px_130px_116px_110px] items-center gap-3.5 border-b border-partner-line px-5 py-[17px] last:border-b-0 max-[1100px]:grid-cols-1"
		>
			<div>
				<strong class="block text-sm font-black">{commissionBusinessName(commission)}</strong>
				<span class="mt-1 block text-xs font-bold text-partner-muted"
					>{commission.plan_id ?? 'Subscription'} • {commission.provider}</span
				>
			</div>
			<div class="font-headline text-[15px] font-bold tracking-[-0.03em]">
				{money(commission.amount_paid, commission.currency)}
			</div>
			<div class="font-headline text-[15px] font-bold tracking-[-0.03em] text-partner-primary-dark">
				{money(commission.commission_amount, commission.currency)}
			</div>
			<div class="text-xs font-black text-partner-muted">{commission.commission_percent}%</div>
			<div class="truncate text-xs font-black text-partner-muted">
				{commission.payment_reference}
			</div>
			<div class="text-xs font-black text-partner-muted">{dateLabel(commission.created_at)}</div>
			<span class={`status-pill ${commissionStatusClass(commission.status)}`}
				>{commissionLabel(commission.status)}</span
			>
		</div>
	{:else}
		<div class="px-5 py-10 text-sm font-bold text-partner-muted">No commission events found.</div>
	{/each}
</section>

<section class="partner-panel mt-[18px]">
	<div class="border-b border-partner-line px-5 py-[18px]">
		<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Payout history</h2>
		<p class="mt-1 text-xs font-bold text-partner-muted">
			Manual partner payouts recorded by Tellio.
		</p>
	</div>
	{#each data.payouts as payout (payout.id)}
		<div
			class="grid grid-cols-[minmax(220px,1fr)_140px_120px_140px] items-center gap-3.5 border-b border-partner-line px-5 py-[17px] last:border-b-0 max-[900px]:grid-cols-1"
		>
			<div>
				<strong class="block text-sm font-black">{payout.notes ?? 'Partner payout'}</strong>
				<span class="mt-1 block text-xs font-bold text-partner-muted"
					>Created {dateLabel(payout.created_at)}</span
				>
			</div>
			<div class="font-headline text-sm font-bold">{money(payout.amount, payout.currency)}</div>
			<span class={`status-pill ${commissionStatusClass(payout.status)}`}
				>{commissionLabel(payout.status)}</span
			>
			<div class="text-xs font-black text-partner-muted">{dateLabel(payout.paid_at)}</div>
		</div>
	{:else}
		<div class="px-5 py-10 text-sm font-bold text-partner-muted">No payouts recorded yet.</div>
	{/each}
</section>
