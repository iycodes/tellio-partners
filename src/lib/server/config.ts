import { env } from '$env/dynamic/private';
import { dev } from '$app/environment';

export const tellioBaseUrl =
	env.TELLIO_API_BASE_URL ??
	env.TELLIO_DASHBOARD_URL ??
	env.PUBLIC_TELLIO_DASHBOARD_URL ??
	'http://localhost:5173';

export const secureCookies = !dev;
export const logLevel = env.LOG_LEVEL ?? (dev ? 'debug' : 'info');
export const partnerAppAuthSecret = env.PARTNER_APP_AUTH_SECRET;

export const cookieOptions = {
	httpOnly: true,
	secure: secureCookies,
	sameSite: 'lax' as const,
	path: '/'
};
