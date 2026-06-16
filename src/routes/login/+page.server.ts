import { fail, redirect } from '@sveltejs/kit';
import { logger } from '$lib/server/logger';
import {
	partnerLogin,
	PartnerAuthSecretError,
	PartnerTokenError,
	setPartnerCookies,
	TellioApiError
} from '$lib/server/tellio';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	if (cookies.get('partnerAccessToken')) redirect(303, '/');
	return {};
};

export const actions: Actions = {
	default: async ({ request, fetch, cookies }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		if (!email || !password) {
			return fail(400, { email, message: 'Enter your partner email and password.' });
		}

		try {
			logger.debug({ email }, 'Partner login attempt started');
			const tokens = await partnerLogin(fetch, email, password);
			logger.debug({ email, responseKeys: Object.keys(tokens) }, 'Partner login response received');
			setPartnerCookies(cookies, tokens);
			logger.info({ email }, 'Partner login succeeded');
		} catch (err) {
			if (err instanceof TellioApiError) {
				logger.warn(
					{
						email,
						status: err.status,
						path: err.path,
						detail: err.message
					},
					'Partner login rejected by Tellio API'
				);

				return fail(err.status === 401 ? 401 : 502, {
					email,
					message:
						err.status === 401
							? 'Invalid partner email or password.'
							: 'Tellio could not complete partner login. Please try again.'
				});
			}

			if (err instanceof PartnerAuthSecretError) {
				logger.error({ email }, 'Partner auth secret is not configured');

				return fail(500, {
					email,
					message: 'Partner authentication is not configured.'
				});
			}

			if (err instanceof PartnerTokenError) {
				logger.error(
					{ email, responseKeys: err.responseKeys },
					'Partner login response was successful but did not include usable partner tokens'
				);

				return fail(502, {
					email,
					message: 'Tellio login succeeded but did not return partner session tokens.'
				});
			}

			logger.error(
				{ email, error: err instanceof Error ? err.message : String(err) },
				'Partner login failed before Tellio returned a usable response'
			);

			return fail(401, {
				email,
				message: 'Could not sign in with those details.'
			});
		}

		redirect(303, '/');
	}
};
