import { partnerApi } from '$lib/server/tellio';
import type {
	PartnerBusiness,
	PartnerReferralCode,
	PartnerSummary,
	PartnerPayout
} from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies, fetch, parent }) => {
	const { partner } = await parent();
	const [summary, businesses, referralCodes, payouts] = await Promise.all([
		partnerApi<{ summary: PartnerSummary }>(fetch, cookies, '/api/partners/dashboard/summary'),
		partnerApi<{ businesses: PartnerBusiness[] }>(
			fetch,
			cookies,
			'/api/partners/dashboard/businesses',
			{},
			{ limit: 4 }
		),
		partnerApi<{ referralCodes: PartnerReferralCode[] }>(
			fetch,
			cookies,
			'/api/partners/dashboard/referral-codes'
		),
		partnerApi<{ payouts: PartnerPayout[] }>(
			fetch,
			cookies,
			'/api/partners/dashboard/payouts',
			{},
			{ limit: 1, status: 'pending' }
		)
	]);

	return {
		partner,
		summary: summary.summary,
		businesses: businesses.businesses,
		referralCodes: referralCodes.referralCodes,
		payouts: payouts.payouts
	};
};
