<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		businessStage,
		commissionLabel,
		commissionStatusClass,
		compactMoney,
		countLabel,
		dateLabel,
		initials,
		money,
		shortDate
	} from '$lib/format';

	let { data } = $props();
	let copied = $state(false);

	const primaryCode = $derived(
		data.referralCodes.find((code) => code.status === 'active') ?? data.referralCodes[0]
	);
	const referralLink = $derived(
		primaryCode
			? `https://dashboard.tellio.review/signup?ref=${encodeURIComponent(primaryCode.code)}`
			: ''
	);
	const nextPayout = $derived(data.payouts[0]?.paid_at ?? data.payouts[0]?.created_at ?? null);

	async function copyReferral() {
		if (!referralLink) return;
		await navigator.clipboard.writeText(referralLink);
		copied = true;
		window.setTimeout(() => (copied = false), 1800);
	}
</script>

<svelte:head><title>Tellio Partners Overview</title></svelte:head>

<div class="mb-5 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
	<div>
		<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">
			Partner overview
		</p>
		<h1
			class="m-0 max-w-[780px] font-headline text-[clamp(34px,4vw,52px)] leading-none tracking-[-0.058em]"
		>
			Track referrals, earnings, and next steps.
		</h1>
		<p class="mt-3.5 max-w-[620px] text-[15px] font-semibold leading-7 text-partner-muted">
			See the businesses you introduced to Tellio, where each one is in the journey, and what
			commission is pending or paid.
		</p>
	</div>
	<div class="flex flex-wrap items-center justify-end gap-2.5">
		<button class="partner-button-ghost" type="button" onclick={copyReferral}
			>{copied ? 'Copied' : 'Copy referral link'}</button
		>
		<a class="partner-button-primary no-underline" href={resolve('/referrals')}>Submit lead</a>
	</div>
</div>

<section
	class="partner-soft-card relative mb-4 overflow-hidden rounded-[32px] border border-partner-primary/15 p-6 shadow-partner-card"
	aria-label="Partner earnings summary"
>
	<div
		class="grid items-stretch gap-3.5 [grid-template-columns:minmax(0,1.2fr)_repeat(3,minmax(180px,1fr))] max-[1100px]:grid-cols-2 max-md:grid-cols-1"
	>
		<div class="min-h-[178px] rounded-3xl border border-partner-line/90 bg-white/80 p-5">
			<span class="text-xs font-extrabold text-partner-muted">Total earned</span>
			<div
				class="mt-5 font-headline text-[clamp(42px,5vw,64px)] font-bold leading-[0.95] tracking-[-0.06em] text-partner-primary-dark"
			>
				{compactMoney(data.summary.totalCommissionEarned)}
			</div>
			<div class="mt-2.5 text-[13px] font-bold text-partner-muted">
				{data.summary.payingBusinesses > 0
					? `Across ${countLabel(data.summary.payingBusinesses, 'paying business', 'paying businesses')}.`
					: 'No paying businesses yet.'}
			</div>
		</div>
		<div class="rounded-3xl border border-partner-line/90 bg-white/80 p-5">
			<span class="text-xs font-extrabold text-partner-muted">Pending commission</span>
			<div class="mt-5 font-headline text-[27px] font-bold tracking-[-0.05em] text-[#8a6413]">
				{compactMoney(data.summary.pendingCommission)}
			</div>
		</div>
		<div class="rounded-3xl border border-partner-line/90 bg-white/80 p-5">
			<span class="text-xs font-extrabold text-partner-muted">Paid commission</span>
			<div
				class="mt-5 font-headline text-[27px] font-bold tracking-[-0.05em] text-partner-primary-dark"
			>
				{compactMoney(data.summary.paidCommission)}
			</div>
		</div>
		<div class="rounded-3xl border border-partner-line/90 bg-white/80 p-5">
			<span class="text-xs font-extrabold text-partner-muted">Next expected payout</span>
			<div class="mt-5 font-headline text-[27px] font-bold tracking-[-0.05em] text-partner-text">
				{nextPayout ? shortDate(nextPayout) : 'Manual review'}
			</div>
		</div>
	</div>
</section>

<div class="mb-4 grid grid-cols-4 gap-3.5 max-md:grid-cols-1">
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Total referrals</span>
		<div class="mt-5 font-headline text-[34px] font-bold tracking-[-0.052em]">
			{data.summary.totalReferrals}
		</div>
		<div class="mt-1 text-xs font-extrabold text-partner-muted">
			Businesses attributed to your code.
		</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Trial businesses</span>
		<div class="mt-5 font-headline text-[34px] font-bold tracking-[-0.052em]">
			{data.summary.trialBusinesses}
		</div>
		<div class="mt-1 text-xs font-extrabold text-partner-muted">Good time to follow up.</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Paying businesses</span>
		<div class="mt-5 font-headline text-[34px] font-bold tracking-[-0.052em]">
			{data.summary.payingBusinesses}
		</div>
		<div class="mt-1 text-xs font-extrabold text-partner-muted">Currently commissionable.</div>
	</div>
	<div class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
		<span class="text-xs font-black text-partner-muted">Conversion rate</span>
		<div class="mt-5 font-headline text-[34px] font-bold tracking-[-0.052em]">
			{data.summary.conversionRate}%
		</div>
		<div class="mt-1 text-xs font-extrabold text-partner-muted">Trial to paid performance.</div>
	</div>
</div>

<div
	class="partner-soft-card mb-[18px] flex items-center justify-between gap-[18px] rounded-3xl border border-partner-primary/15 px-[18px] py-4 shadow-partner-card max-md:flex-col max-md:items-start"
>
	<div class="flex items-center gap-[13px]">
		<div class="grid h-[42px] w-[42px] flex-none place-items-center rounded-[15px] bg-white">
			<img class="h-[25px] w-[25px]" src="/emblem.svg" alt="" />
		</div>
		<div>
			<strong class="block text-sm font-black">
				{data.summary.trialBusinesses > 0
					? `${countLabel(data.summary.trialBusinesses, 'trial business', 'trial businesses')} ${data.summary.trialBusinesses === 1 ? 'needs' : 'need'} follow-up.`
					: 'No trial businesses need follow-up right now.'}
			</strong>
			<span class="mt-1 block text-[13px] font-bold text-partner-muted"
				>Commission is created only after confirmed paid subscription payments.</span
			>
		</div>
	</div>
	<a class="partner-button-ghost no-underline" href={resolve('/businesses?status=trial')}
		>View follow-ups</a
	>
</div>

<div class="grid grid-cols-[minmax(0,1fr)_350px] items-start gap-[18px] max-[1100px]:grid-cols-1">
	<div>
		<section class="partner-panel">
			<div
				class="flex items-start justify-between gap-4 border-b border-partner-line px-5 py-[18px]"
			>
				<div>
					<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">
						Recent referred businesses
					</h2>
					<p class="mt-1 text-xs font-bold text-partner-muted">
						Progress across businesses connected to your partner link.
					</p>
				</div>
				<a class="partner-button-ghost no-underline" href={resolve('/businesses')}>View all</a>
			</div>
			<div class="grid">
				{#each data.businesses as business (business.client_id)}
					<a
						class="flex items-center gap-3.5 border-b border-partner-line px-5 py-4 text-partner-text no-underline last:border-b-0 max-md:items-start"
						href={resolve(`/businesses/${business.client_id}`)}
					>
						<div
							class="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-partner-primary font-black text-white"
						>
							{initials(business.client_name)}
						</div>
						<div class="min-w-0 flex-1">
							<div class="text-sm font-black">{business.client_name}</div>
							<div class="mt-1 text-xs font-extrabold text-partner-muted">
								{business.client_category} • {businessStage(business)} • {dateLabel(
									business.attributed_at
								)}
							</div>
						</div>
						<span class={`status-pill ${commissionStatusClass(business.commission_status)}`}>
							{business.commission_amount
								? money(business.commission_amount)
								: commissionLabel(business.commission_status)}
						</span>
					</a>
				{:else}
					<div class="px-5 py-8 text-sm font-bold text-partner-muted">
						No referred businesses yet.
					</div>
				{/each}
			</div>
		</section>

		<section class="partner-panel mt-[18px]">
			<div class="border-b border-partner-line px-5 py-[18px]">
				<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Recent activity</h2>
				<p class="mt-1 text-xs font-bold text-partner-muted">
					Referral and commission events from your account.
				</p>
			</div>
			<div class="grid">
				{#each data.summary.recentActivity as activity (`${activity.type}-${activity.created_at}-${activity.title}`)}
					<div
						class="flex items-center gap-3.5 border-b border-partner-line px-5 py-4 last:border-b-0 max-md:items-start"
					>
						<div
							class="grid h-[42px] w-[42px] flex-none place-items-center rounded-[15px] bg-partner-primary-soft text-xs font-black text-partner-primary-dark"
						>
							{activity.amount ? '₦' : 'OK'}
						</div>
						<div class="min-w-0 flex-1">
							<div class="text-sm font-black">{activity.title}</div>
							<div class="mt-1 text-xs font-extrabold text-partner-muted">
								{dateLabel(activity.created_at)}{activity.description
									? ` • ${activity.description}`
									: ''}
							</div>
						</div>
						{#if activity.amount}
							<span class="status-pill status-paid">{money(activity.amount)}</span>
						{:else if activity.status}
							<span class={`status-pill ${commissionStatusClass(activity.status)}`}
								>{commissionLabel(activity.status)}</span
							>
						{/if}
					</div>
				{:else}
					<div class="px-5 py-8 text-sm font-bold text-partner-muted">No recent activity yet.</div>
				{/each}
			</div>
		</section>
	</div>

	<aside class="grid gap-3.5">
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Referral link</h2>
			<p class="mb-4 mt-1.5 text-xs font-extrabold leading-[1.55] text-partner-muted">
				Share this with businesses. The code remains attached during trial and conversion.
			</p>
			<div
				class="flex items-center gap-2.5 rounded-2xl border border-dashed border-partner-primary/30 bg-partner-primary-soft p-3"
			>
				<div class="min-w-0 flex-1">
					<div class="text-xs font-extrabold text-partner-muted">
						{primaryCode?.code ?? 'No code yet'}
					</div>
					<div class="[overflow-wrap:anywhere] text-[13px] font-black text-partner-primary-dark">
						{referralLink || 'Ask Tellio to create a code.'}
					</div>
				</div>
				<button
					class="grid h-[42px] w-[42px] flex-none place-items-center rounded-[14px] border border-partner-line bg-white text-[13px] font-black text-partner-text"
					type="button"
					onclick={copyReferral}>↗</button
				>
			</div>
			<div
				class="qr-box mx-auto mb-2.5 mt-[18px] grid h-[132px] w-[132px] place-items-center rounded-[22px] border border-partner-line"
			>
				<img class="h-[25px] w-[25px]" src="/emblem.svg" alt="" />
			</div>
			<a class="partner-button-ghost w-full no-underline" href={resolve('/referrals')}
				>Referral tools</a
			>
		</section>

		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Ready for payout</h2>
			<div
				class="mt-3 font-headline text-[34px] font-bold tracking-[-0.05em] text-partner-primary-dark"
			>
				{money(data.summary.payableCommission)}
			</div>
			<p class="mb-4 mt-1.5 text-xs font-extrabold leading-[1.55] text-partner-muted">
				Pending manual review by Tellio.
			</p>
			<a class="partner-button-ghost w-full no-underline" href={resolve('/earnings')}
				>View earnings</a
			>
		</section>
	</aside>
</div>
