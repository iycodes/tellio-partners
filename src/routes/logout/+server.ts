import { redirect, type RequestHandler } from '@sveltejs/kit';
import { clearPartnerCookies } from '$lib/server/tellio';

export const GET: RequestHandler = async ({ cookies }) => {
	clearPartnerCookies(cookies);
	redirect(303, '/login');
};
