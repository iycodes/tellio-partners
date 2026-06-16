import { fail } from '@sveltejs/kit';
import { cachePartner } from '$lib/server/partner-session-cache';
import { partnerApi } from '$lib/server/tellio';
import type { Actions, PageServerLoad } from './$types';
import type { SafePartner } from '$lib/types';

export const load: PageServerLoad = async ({ parent }) => {
	const { partner } = await parent();
	return { partner };
};

export const actions: Actions = {
	updateProfile: async ({ request, fetch, cookies }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();

		if (!name) return fail(400, { message: 'Name is required.' });

		const { partner } = await partnerApi<{ partner: SafePartner }>(
			fetch,
			cookies,
			'/api/partners/me',
			{
				method: 'PATCH',
				body: JSON.stringify({
					name,
					phone: nullable(form.get('phone'))
				})
			}
		);
		const accessToken = cookies.get('partnerAccessToken');

		if (accessToken) cachePartner(accessToken, partner);

		return { ok: true, message: 'Profile updated.', partner };
	}
};

function nullable(value: FormDataEntryValue | null) {
	const stringValue = String(value ?? '').trim();
	return stringValue || null;
}
