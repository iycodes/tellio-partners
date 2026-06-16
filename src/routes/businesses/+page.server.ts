import { partnerApi } from '$lib/server/tellio';
import type { PartnerBusiness } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies, fetch, url }) => {
	const status = url.searchParams.get('status') ?? 'all';
	const search = url.searchParams.get('search') ?? '';
	const page = url.searchParams.get('page') ?? '1';

	const data = await partnerApi<{ businesses: PartnerBusiness[]; page: number; limit: number }>(
		fetch,
		cookies,
		'/api/partners/dashboard/businesses',
		{},
		{ page, limit: 25, status, search }
	);

	return { ...data, status, search };
};
