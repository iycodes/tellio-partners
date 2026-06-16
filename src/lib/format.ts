import type { PartnerBusiness, PartnerCommission } from '$lib/types';

export function money(value: number | null | undefined, currency = 'NGN') {
	const amount = (value ?? 0) / 100;

	return new Intl.NumberFormat('en-NG', {
		style: 'currency',
		currency,
		maximumFractionDigits: amount % 1 === 0 ? 0 : 2
	}).format(amount);
}

export function compactMoney(value: number | null | undefined, currency = 'NGN') {
	const amount = (value ?? 0) / 100;

	return new Intl.NumberFormat('en-NG', {
		style: 'currency',
		currency,
		notation: 'compact',
		maximumFractionDigits: 1
	}).format(amount);
}

export function dateLabel(value: string | null | undefined) {
	if (!value) return 'Not set';

	return new Intl.DateTimeFormat('en-NG', {
		month: 'short',
		day: 'numeric',
		year: 'numeric'
	}).format(new Date(value));
}

export function shortDate(value: string | null | undefined) {
	if (!value) return 'Not set';

	return new Intl.DateTimeFormat('en-NG', {
		month: 'short',
		day: 'numeric'
	}).format(new Date(value));
}

export function initials(name: string | null | undefined) {
	return (name ?? 'Partner')
		.split(/\s+/)
		.filter(Boolean)
		.slice(0, 2)
		.map((part) => part[0]?.toUpperCase())
		.join('');
}

export function businessStage(business: PartnerBusiness) {
	const status = business.subscription_status?.toLowerCase() ?? '';
	const plan = business.plan?.toLowerCase() ?? '';

	if (business.first_paid_at || status.includes('active') || status.includes('paid'))
		return 'Paying';
	if (business.trial_end || status.includes('trial') || plan.includes('trial')) return 'Trial';
	if (status.includes('cancel')) return 'Inactive';
	return 'Free';
}

export function commissionLabel(value: string | null | undefined) {
	const normalized = value?.toLowerCase() ?? '';
	if (normalized === 'payable') return 'Ready';
	if (!normalized || normalized === 'none') return 'Not yet';
	return normalized[0]?.toUpperCase() + normalized.slice(1);
}

export function commissionStatusClass(value: string | null | undefined) {
	const normalized = value?.toLowerCase() ?? '';
	if (normalized === 'paid' || normalized === 'payable') return 'status-paid';
	if (normalized === 'pending') return 'status-pending';
	if (normalized === 'void' || normalized === 'reversed') return 'status-danger';
	return 'status-muted';
}

export function commissionBusinessName(commission: PartnerCommission) {
	return commission.client_name ?? `Business ${commission.client_id.slice(0, 8)}`;
}

export function countLabel(count: number, singular: string, plural = `${singular}s`) {
	return `${count} ${count === 1 ? singular : plural}`;
}
