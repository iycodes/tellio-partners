<script lang="ts">
	import { resolve } from '$app/paths';
	import emblem from '$lib/assets/emblem.svg';
	import { compactMoney, initials } from '$lib/format';
	import type { PartnerReferralCode, SafePartner } from '$lib/types';

	type Props = {
		partner: SafePartner | null;
		referralCodes?: PartnerReferralCode[];
		pathname: string;
		pendingCommission?: number;
		children: import('svelte').Snippet;
	};

	let { partner, referralCodes = [], pathname, pendingCommission = 0, children }: Props = $props();

	const nav = [
		{ href: '/', label: 'Overview', icon: '⌂' },
		{ href: '/referrals', label: 'Referrals', icon: '↗' },
		{ href: '/businesses', label: 'Businesses', icon: '▦' },
		{ href: '/earnings', label: 'Earnings', icon: '₦' },
		{ href: '/resources', label: 'Resources', icon: '✦' },
		{ href: '/settings', label: 'Settings', icon: '⚙' }
	] as const;

	const primaryCode = $derived(
		referralCodes.find((code) => code.status === 'active') ?? referralCodes[0]
	);
	const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
</script>

<div class="min-h-screen">
	<input class="peer fixed h-px w-px opacity-0" id="partner-mobile-nav" type="checkbox" />

	<header
		class="partner-nav-bg sticky top-4 z-20 mx-auto mt-4 flex w-[min(calc(100%-36px),1260px)] items-center justify-between gap-[18px] overflow-hidden rounded-[28px] border border-white/10 px-4 py-3 shadow-partner-nav backdrop-blur-xl max-[1100px]:flex-wrap max-md:top-2.5 max-md:mt-2.5 max-md:w-[calc(100%-20px)] max-md:px-3"
	>
		<a class="relative z-[1] flex items-center gap-3 no-underline" href={resolve('/')}>
			<span class="grid h-[50px] w-[50px] place-items-center max-md:h-10 max-md:w-10">
				<img
					class="h-[46px] w-[46px] object-contain max-md:h-[34px] max-md:w-[34px]"
					src={emblem}
					alt="Tellio"
				/>
			</span>
			<span>
				<strong class="block font-headline text-lg tracking-[-0.03em] text-white">Tellio</strong>
				<span class="mt-0.5 block text-xs font-extrabold text-white/70">Partners</span>
			</span>
		</a>

		<nav
			class="relative z-[1] flex min-w-0 flex-1 justify-center max-[1100px]:order-3 max-[1100px]:w-full max-[1100px]:flex-[0_0_100%] max-md:hidden"
			aria-label="Partner navigation"
		>
			<ul class="flex list-none flex-wrap justify-center gap-1.5 p-0">
				{#each nav as item (item.href)}
					<li>
						<a
							class={[
								'relative flex items-center justify-between gap-2.5 rounded-full border px-3.5 py-2.5 text-[13px] font-extrabold no-underline transition hover:-translate-y-px hover:border-white/10 hover:bg-white/10 hover:text-white',
								isActive(item.href)
									? 'border-white/15 bg-partner-primary text-white shadow-partner-green'
									: 'border-transparent text-white/75'
							]}
							href={resolve(item.href)}
						>
							<span class="inline-flex items-center gap-2.5">
								<i
									class={[
										'h-2 w-2 rounded-full',
										isActive(item.href)
											? 'bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.18),0_0_18px_rgba(255,255,255,0.72)] [animation:activeNavDotPulse_1.8s_ease-in-out_infinite]'
											: 'bg-white/30'
									]}
								></i>
								{item.label}
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="relative z-[1] flex items-center gap-3 max-md:hidden">
			<div
				class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-black text-white/85"
			>
				<span
					class="grid h-6 w-6 place-items-center rounded-full bg-partner-primary text-[10px] font-black text-white"
				>
					{initials(partner?.name)}
				</span>
				{partner?.name ?? 'Partner'}
			</div>
		</div>

		<label
			class="hidden h-11 w-11 flex-none cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border border-white/15 bg-white/10 max-md:inline-flex"
			for="partner-mobile-nav"
			aria-label="Open partner navigation"
		>
			<span class="h-0.5 w-[18px] rounded-full bg-white"></span>
			<span class="h-0.5 w-[18px] rounded-full bg-white"></span>
			<span class="h-0.5 w-[18px] rounded-full bg-white"></span>
		</label>
	</header>

	<main
		class="mx-auto w-[min(100%,1260px)] px-[34px] pb-14 pt-[34px] max-md:px-[18px] max-md:pb-11"
	>
		{@render children()}
	</main>

	<label
		class="fixed inset-0 z-[25] hidden bg-[radial-gradient(circle_at_84%_18%,rgba(22,156,35,0.22),transparent_24%),rgba(17,20,16,0.52)] opacity-0 backdrop-blur-md peer-checked:block peer-checked:opacity-100"
		for="partner-mobile-nav"
		aria-label="Close partner navigation"
	></label>
	<nav
		class="pointer-events-none fixed bottom-3.5 right-3.5 top-3.5 z-[30] hidden w-[min(86vw,360px)] translate-x-[calc(100%+20px)] flex-col gap-4 overflow-hidden rounded-[34px] border border-white/10 bg-partner-nav-dark/95 p-[18px] opacity-0 shadow-partner-drawer backdrop-blur-xl transition max-md:flex peer-checked:pointer-events-auto peer-checked:translate-x-0 peer-checked:opacity-100"
		aria-label="Partner mobile navigation"
	>
		<div class="relative z-[1] flex items-center justify-between gap-3.5">
			<div>
				<strong class="block font-headline text-lg tracking-[-0.03em] text-white"
					>Tellio Partners</strong
				>
				<span class="mt-1 block text-xs font-extrabold text-white/60">Referral command center</span>
			</div>
			<label
				class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[22px] font-extrabold text-white"
				for="partner-mobile-nav">×</label
			>
		</div>
		<div class="rounded-[26px] border border-white/10 bg-white/10 p-[15px]">
			<span class="block text-[11px] font-black uppercase tracking-[0.12em] text-white/60"
				>Referral code</span
			>
			<strong class="mt-2 block font-headline text-[28px] tracking-[-0.05em] text-white"
				>{primaryCode?.code ?? 'Pending'}</strong
			>
			<small class="mt-1.5 block text-xs font-bold text-white/70"
				>{compactMoney(pendingCommission)} pending</small
			>
		</div>
		<div class="grid gap-2">
			{#each nav as item (item.href)}
				<a
					class={[
						'flex items-center justify-between gap-3.5 rounded-[20px] border px-3.5 py-3.5 text-[15px] font-black no-underline',
						isActive(item.href)
							? 'border-white/15 bg-partner-primary text-white shadow-partner-green'
							: 'border-transparent bg-white/[0.045] text-white/70'
					]}
					href={resolve(item.href)}
				>
					<span>{item.label}</span><span class="inline-flex w-7 justify-center text-lg"
						>{item.icon}</span
					>
				</a>
			{/each}
		</div>
		<a
			class="mt-auto flex justify-center rounded-[20px] bg-partner-primary p-[15px] text-sm font-black text-white no-underline shadow-partner-green"
			href={resolve('/referrals')}>Copy referral link</a
		>
	</nav>
</div>
