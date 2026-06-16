import { partnerApi } from '$lib/server/tellio';
import type { PartnerBusiness, PartnerCommission } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies, fetch, params }) => {
	const data = await partnerApi<{ business: PartnerBusiness; commissions: PartnerCommission[] }>(
		fetch,
		cookies,
		`/api/partners/dashboard/businesses/${params.clientId}`,
		{},
		{ commissionLimit: 20 }
	);

	return data;
};
