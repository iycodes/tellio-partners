import { fail } from '@sveltejs/kit';
import { partnerApi } from '$lib/server/tellio';
import type { Actions, PageServerLoad } from './$types';
import type { PartnerReferralCode } from '$lib/types';

export const load: PageServerLoad = async ({ cookies, fetch }) => {
	const { referralCodes } = await partnerApi<{ referralCodes: PartnerReferralCode[] }>(
		fetch,
		cookies,
		'/api/partners/dashboard/referral-codes'
	);

	return { referralCodes };
};

export const actions: Actions = {
	createLead: async ({ request, fetch, cookies }) => {
		const form = await request.formData();
		const businessName = String(form.get('businessName') ?? '').trim();

		if (!businessName) {
			return fail(400, { message: 'Business name is required.' });
		}

		await partnerApi<{ lead: { id: string } }>(
			fetch,
			cookies,
			'/api/partners/dashboard/referral-leads',
			{
				method: 'POST',
				body: JSON.stringify({
					businessName,
					contactName: nullable(form.get('contactName')),
					email: nullable(form.get('email')),
					phone: nullable(form.get('phone')),
					category: nullable(form.get('category')),
					note: nullable(form.get('note'))
				})
			}
		);

		return { ok: true, message: 'Lead submitted to Tellio.' };
	}
};

function nullable(value: FormDataEntryValue | null) {
	const stringValue = String(value ?? '').trim();
	return stringValue || null;
}
