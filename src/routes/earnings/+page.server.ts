import { partnerApi } from '$lib/server/tellio';
import type { PartnerCommission, PartnerPayout, PartnerSummary } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies, fetch, url }) => {
	const status = url.searchParams.get('status') ?? 'all';
	const [summary, commissions, payouts] = await Promise.all([
		partnerApi<{ summary: PartnerSummary }>(fetch, cookies, '/api/partners/dashboard/summary'),
		partnerApi<{ commissions: PartnerCommission[]; page: number; limit: number }>(
			fetch,
			cookies,
			'/api/partners/dashboard/commissions',
			{},
			{ limit: 50, status }
		),
		partnerApi<{ payouts: PartnerPayout[] }>(
			fetch,
			cookies,
			'/api/partners/dashboard/payouts',
			{},
			{ limit: 20, status: 'all' }
		)
	]);

	return {
		status,
		summary: summary.summary,
		commissions: commissions.commissions,
		payouts: payouts.payouts
	};
};
