import { redirect, type Handle } from '@sveltejs/kit';
import { cachePartner, getCachedPartner } from '$lib/server/partner-session-cache';
import { partnerApi } from '$lib/server/tellio';
import type { SafePartner } from '$lib/types';

const publicPrefixes = ['/login', '/logout'];
const publicFiles = ['/robots.txt', '/emblem.svg'];

function isPublicPath(pathname: string) {
	return (
		publicPrefixes.some((path) => pathname.startsWith(path)) ||
		publicFiles.includes(pathname) ||
		pathname.startsWith('/_app/')
	);
}

export const handle: Handle = async ({ event, resolve }) => {
	if (isPublicPath(event.url.pathname)) {
		return resolve(event);
	}

	const accessToken = event.cookies.get('partnerAccessToken');

	if (!accessToken) {
		redirect(303, '/login');
	}

	const cachedPartner = getCachedPartner(accessToken);

	if (cachedPartner) {
		event.locals.partner = cachedPartner;
		return resolve(event);
	}

	const { partner } = await partnerApi<{ partner: SafePartner }>(
		event.fetch,
		event.cookies,
		'/api/partners/me'
	);
	const currentAccessToken = event.cookies.get('partnerAccessToken') ?? accessToken;

	event.locals.partner = partner;
	cachePartner(currentAccessToken, partner);

	return resolve(event);
};
