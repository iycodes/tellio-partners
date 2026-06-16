<script lang="ts">
	let { data, form } = $props();
	let copied = $state(false);
	let copiedMessage = $state(false);

	const primaryCode = $derived(
		data.referralCodes.find((code) => code.status === 'active') ?? data.referralCodes[0]
	);
	const referralLink = $derived(
		primaryCode
			? `https://dashboard.tellio.review/signup?ref=${encodeURIComponent(primaryCode.code)}`
			: ''
	);
	const message = $derived(
		`I thought Tellio could help your business collect more reviews and convert customer feedback into growth. You can sign up here: ${referralLink}`
	);

	async function copyText(value: string, type: 'link' | 'message') {
		if (!value) return;
		await navigator.clipboard.writeText(value);
		if (type === 'link') {
			copied = true;
			window.setTimeout(() => (copied = false), 1800);
		} else {
			copiedMessage = true;
			window.setTimeout(() => (copiedMessage = false), 1800);
		}
	}
</script>

<svelte:head><title>Referral Tools | Tellio Partners</title></svelte:head>

<div class="mb-5 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
	<div>
		<p class="mb-2 text-xs font-black uppercase tracking-[0.16em] text-partner-primary">
			Referral tools
		</p>
		<h1
			class="m-0 max-w-[760px] font-headline text-[clamp(34px,4vw,52px)] leading-none tracking-[-0.058em]"
		>
			Share Tellio with the right businesses.
		</h1>
		<p class="mt-3.5 max-w-[620px] text-[15px] font-semibold leading-7 text-partner-muted">
			Copy your tracked link, share a short pitch, or submit a business lead directly to Tellio.
		</p>
	</div>
	<button class="partner-button-ghost" type="button" onclick={() => copyText(message, 'message')}
		>{copiedMessage ? 'Copied' : 'Copy message'}</button
	>
</div>

<div class="grid grid-cols-[minmax(0,1fr)_360px] gap-[18px] max-[1100px]:grid-cols-1">
	<div class="grid gap-[18px]">
		<section class="partner-panel p-5">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Referral link</h2>
			<p class="mb-4 mt-1.5 text-xs font-extrabold leading-[1.55] text-partner-muted">
				Share this URL with businesses. Signup attribution uses the `ref` value.
			</p>
			<div
				class="flex items-center gap-2.5 rounded-2xl border border-dashed border-partner-primary/30 bg-partner-primary-soft p-3 max-md:flex-col max-md:items-stretch"
			>
				<div class="min-w-0 flex-1">
					<div class="text-xs font-extrabold text-partner-muted">
						{primaryCode?.code ?? 'No referral code'}
					</div>
					<div class="[overflow-wrap:anywhere] text-[15px] font-black text-partner-primary-dark">
						{referralLink || 'Ask Tellio to create your referral code.'}
					</div>
				</div>
				<button
					class="partner-button-ghost"
					type="button"
					onclick={() => copyText(referralLink, 'link')}>{copied ? 'Copied' : 'Copy link'}</button
				>
			</div>
			<div class="mt-4 flex flex-wrap gap-2">
				<a
					class="rounded-full border border-partner-primary/15 bg-white px-3.5 py-2.5 text-[13px] font-black text-partner-text no-underline"
					href={`https://wa.me/?text=${encodeURIComponent(message)}`}>WhatsApp</a
				>
				<a
					class="rounded-full border border-partner-primary/15 bg-white px-3.5 py-2.5 text-[13px] font-black text-partner-text no-underline"
					href={`mailto:?subject=${encodeURIComponent('Try Tellio')}&body=${encodeURIComponent(message)}`}
					>Email</a
				>
				<button
					class="rounded-full border border-partner-primary/15 bg-white px-3.5 py-2.5 text-[13px] font-black text-partner-text"
					type="button"
					onclick={() => copyText(message, 'message')}>Copy short pitch</button
				>
			</div>
		</section>

		<section class="partner-panel">
			<div class="border-b border-partner-line px-5 py-[18px]">
				<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Suggested message</h2>
				<p class="mt-1 text-xs font-bold text-partner-muted">
					A short note partners can send to qualified businesses.
				</p>
			</div>
			<div class="p-5">
				<textarea
					class="min-h-36 w-full rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-sm font-bold leading-6 text-partner-text outline-0"
					>{message}</textarea
				>
			</div>
		</section>

		<section class="partner-panel">
			<div class="border-b border-partner-line px-5 py-[18px]">
				<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Submit a business lead</h2>
				<p class="mt-1 text-xs font-bold text-partner-muted">
					Send Tellio a warm lead to follow up.
				</p>
			</div>
			{#if form?.message}
				<div
					class="mx-5 mt-5 rounded-2xl border border-partner-primary/15 bg-partner-primary-soft p-3 text-sm font-bold text-partner-primary-dark"
				>
					{form.message}
				</div>
			{/if}
			<form
				class="grid grid-cols-2 gap-3.5 p-5 max-md:grid-cols-1"
				method="POST"
				action="?/createLead"
			>
				<label class="grid gap-2 text-xs font-black text-partner-muted"
					>Business name
					<input
						class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
						name="businessName"
						required
					/>
				</label>
				<label class="grid gap-2 text-xs font-black text-partner-muted"
					>Contact person
					<input
						class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
						name="contactName"
					/>
				</label>
				<label class="grid gap-2 text-xs font-black text-partner-muted"
					>Email
					<input
						class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
						name="email"
						type="email"
					/>
				</label>
				<label class="grid gap-2 text-xs font-black text-partner-muted"
					>Phone
					<input
						class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
						name="phone"
					/>
				</label>
				<label class="grid gap-2 text-xs font-black text-partner-muted"
					>Business category
					<select
						class="rounded-2xl border border-partner-line bg-white p-3.5 text-base font-bold text-partner-text"
						name="category"
					>
						<option value="">Select category</option>
						<option>Hotel</option><option>Restaurant</option><option>Cafe</option><option
							>Events</option
						><option>Retail</option><option>Healthcare</option>
					</select>
				</label>
				<label class="col-span-full grid gap-2 text-xs font-black text-partner-muted"
					>Note
					<textarea
						class="min-h-28 rounded-2xl border border-partner-line bg-[#fbfdfb] p-3.5 text-base font-bold text-partner-text outline-0"
						name="note"
					></textarea>
				</label>
				<div class="col-span-full flex justify-end">
					<button class="partner-button-primary" type="submit">Submit lead</button>
				</div>
			</form>
		</section>
	</div>

	<aside class="grid content-start gap-3.5">
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Referral QR</h2>
			<div
				class="qr-box mx-auto my-[18px] grid h-[170px] w-[170px] place-items-center rounded-[22px] border border-partner-line"
			>
				<img class="h-[31px] w-[31px]" src="/emblem.svg" alt="" />
			</div>
			<p class="text-xs font-bold leading-5 text-partner-muted">
				QR artwork can be downloaded once the QR generation endpoint is available.
			</p>
		</section>
		<section class="rounded-3xl border border-partner-line bg-white p-[18px] shadow-partner-card">
			<h2 class="m-0 font-headline text-[17px] tracking-[-0.035em]">Codes</h2>
			<div class="mt-4 grid gap-2">
				{#each data.referralCodes as code (code.id)}
					<div class="rounded-2xl border border-partner-line bg-[#fbfdfb] p-3">
						<strong class="block text-sm font-black">{code.code}</strong>
						<span class="mt-1 block text-xs font-bold text-partner-muted"
							>{code.label ?? 'Referral code'} • {code.status}</span
						>
					</div>
				{:else}
					<p class="text-sm font-bold text-partner-muted">No referral codes yet.</p>
				{/each}
			</div>
		</section>
	</aside>
</div>
