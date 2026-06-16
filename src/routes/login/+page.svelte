<script lang="ts">
	let { form } = $props();
</script>

<svelte:head><title>Tellio Partners Login</title></svelte:head>

<main
	class="relative grid min-h-screen place-items-center overflow-hidden bg-[radial-gradient(circle_at_18%_16%,rgba(22,156,35,0.13),transparent_28%),radial-gradient(circle_at_84%_78%,rgba(95,127,156,0.14),transparent_28%),linear-gradient(135deg,#f6f8f6_0%,#fbfbf7_48%,#edf9ef_100%)] px-[18px] py-[34px] max-[620px]:p-3.5"
>
	<section
		class="relative z-[1] grid w-[min(100%,1120px)] grid-cols-[minmax(0,1.08fr)_430px] overflow-hidden rounded-[32px] border border-partner-line/90 bg-white/75 shadow-[0_28px_90px_rgba(25,42,29,0.13)] backdrop-blur-xl max-[900px]:grid-cols-1 max-[620px]:rounded-3xl"
		aria-label="Tellio partner sign in"
	>
		<div class="partner-soft-card p-[42px] max-[620px]:p-6">
			<div
				class="mb-16 inline-flex items-center gap-3 rounded-full border border-partner-line bg-white/80 px-3 py-2"
			>
				<img class="h-8 w-8" src="/emblem.svg" alt="Tellio" />
				<span class="font-headline text-base font-bold tracking-[-0.03em]">Tellio Partners</span>
			</div>
			<p class="mb-4 text-xs font-black uppercase tracking-[0.18em] text-partner-primary">
				Referrals, earnings, progress
			</p>
			<h1
				class="m-0 font-headline text-[clamp(40px,5vw,66px)] font-bold leading-[0.98] tracking-[-0.06em]"
			>
				Track the businesses you bring to Tellio.
			</h1>
			<p class="mt-5 max-w-[580px] text-[15px] font-semibold leading-7 text-partner-muted">
				Sign in to see referred businesses, trial progress, commission status, payout history, and
				follow-up actions.
			</p>
			<div class="mt-10 grid grid-cols-2 gap-3.5 max-[620px]:grid-cols-1">
				<div class="rounded-3xl border border-partner-line bg-white/85 p-[18px]">
					<span class="text-xs font-extrabold text-partner-muted">Businesses referred</span>
					<div class="mt-5 font-headline text-[34px] font-bold tracking-[-0.052em]">18</div>
				</div>
				<div class="rounded-3xl border border-partner-line bg-white/85 p-[18px]">
					<span class="text-xs font-extrabold text-partner-muted">Pending commission</span>
					<div
						class="mt-5 font-headline text-[34px] font-bold tracking-[-0.052em] text-partner-primary-dark"
					>
						₦84k
					</div>
				</div>
			</div>
		</div>

		<div
			class="grid content-center bg-white/95 px-[38px] py-11 max-[900px]:px-6 max-[900px]:py-[30px]"
		>
			<div class="mb-[30px]">
				<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">
					Partner sign in
				</p>
				<h2 class="m-0 font-headline text-[31px] font-bold tracking-[-0.055em]">Welcome back.</h2>
			</div>

			{#if form?.message}
				<div
					class="mb-4 rounded-2xl border border-partner-coral/20 bg-partner-coral/10 p-3 text-sm font-bold text-[#9d321f]"
				>
					{form.message}
				</div>
			{/if}

			<form method="POST">
				<label class="mb-2 block text-xs font-black text-partner-muted" for="email"
					>Email address</label
				>
				<input
					class="mb-4 w-full rounded-2xl border border-partner-line bg-[#fbfdfb] px-[15px] py-[15px] text-base font-bold text-partner-text outline-0 transition focus:border-partner-primary/45 focus:bg-white focus:shadow-[0_0_0_5px_rgba(22,156,35,0.08)]"
					id="email"
					name="email"
					type="email"
					value={form?.email ?? ''}
					autocomplete="email"
					required
				/>
				<label class="mb-2 block text-xs font-black text-partner-muted" for="password"
					>Password</label
				>
				<input
					class="mb-5 w-full rounded-2xl border border-partner-line bg-[#fbfdfb] px-[15px] py-[15px] text-base font-bold text-partner-text outline-0 transition focus:border-partner-primary/45 focus:bg-white focus:shadow-[0_0_0_5px_rgba(22,156,35,0.08)]"
					id="password"
					name="password"
					type="password"
					autocomplete="current-password"
					required
				/>
				<button class="partner-button-primary w-full rounded-[17px] p-4 text-sm" type="submit"
					>Sign in to partner portal</button
				>
			</form>
		</div>
	</section>
</main>
