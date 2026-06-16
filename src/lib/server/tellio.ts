import { error, redirect, type Cookies } from '@sveltejs/kit';
import { clearCachedPartner } from './partner-session-cache';
import { cookieOptions, partnerAppAuthSecret, tellioBaseUrl } from './config';

type ApiFetch = typeof fetch;

type LoginResponse = {
	accessToken?: string;
	refreshToken?: string;
	access_token?: string;
	refresh_token?: string;
	token?: string;
	tokenType?: string;
	partnerId?: string;
	subject?: { type?: string; id?: string };
	tokens?: {
		accessToken?: string;
		refreshToken?: string;
		access_token?: string;
		refresh_token?: string;
	};
};

export class TellioApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly path: string
	) {
		super(message);
		this.name = 'TellioApiError';
	}
}

export class PartnerTokenError extends Error {
	constructor(readonly responseKeys: string[]) {
		super('Tellio auth response did not include partner access and refresh tokens.');
		this.name = 'PartnerTokenError';
	}
}

export class PartnerAuthSecretError extends Error {
	constructor() {
		super('PARTNER_APP_AUTH_SECRET is required for Tellio partner auth requests.');
		this.name = 'PartnerAuthSecretError';
	}
}

function url(
	path: string,
	query?: URLSearchParams | Record<string, string | number | undefined | null>
) {
	const apiUrl = new URL(path, tellioBaseUrl);
	const params = query instanceof URLSearchParams ? query : new URLSearchParams();

	if (!(query instanceof URLSearchParams) && query) {
		for (const [key, value] of Object.entries(query)) {
			if (value !== undefined && value !== null && value !== '') params.set(key, String(value));
		}
	}

	for (const [key, value] of params) apiUrl.searchParams.set(key, value);

	return apiUrl;
}

function partnerAuthHeaders() {
	if (!partnerAppAuthSecret) {
		throw new PartnerAuthSecretError();
	}

	return {
		'content-type': 'application/json',
		'x-tellio-partner-app-secret': partnerAppAuthSecret
	};
}

export function setPartnerCookies(cookies: Cookies, tokens: LoginResponse) {
	const accessToken =
		tokens.accessToken ??
		tokens.access_token ??
		tokens.tokens?.accessToken ??
		tokens.tokens?.access_token ??
		tokens.token;
	const refreshToken =
		tokens.refreshToken ??
		tokens.refresh_token ??
		tokens.tokens?.refreshToken ??
		tokens.tokens?.refresh_token;

	if (!accessToken || !refreshToken) {
		throw new PartnerTokenError(Object.keys(tokens));
	}

	cookies.set('partnerAccessToken', accessToken, cookieOptions);
	cookies.set('partnerRefreshToken', refreshToken, cookieOptions);
}

export function clearPartnerCookies(cookies: Cookies) {
	clearCachedPartner(cookies.get('partnerAccessToken'));
	cookies.delete('partnerAccessToken', cookieOptions);
	cookies.delete('partnerRefreshToken', cookieOptions);
	cookies.delete('partnerSsoState', cookieOptions);
}

export async function partnerLogin(fetcher: ApiFetch, email: string, password: string) {
	return tellioRequest<LoginResponse>(fetcher, '/api/auth/partner/login', {
		method: 'POST',
		body: JSON.stringify({ email, password }),
		headers: partnerAuthHeaders()
	});
}

async function refreshAccessToken(fetcher: ApiFetch, cookies: Cookies) {
	const refreshToken = cookies.get('partnerRefreshToken');
	if (!refreshToken) return false;

	try {
		const tokens = await tellioRequest<LoginResponse>(fetcher, '/api/auth/partner/refresh', {
			method: 'POST',
			body: JSON.stringify({ refreshToken }),
			headers: partnerAuthHeaders()
		});

		setPartnerCookies(cookies, tokens);
		return true;
	} catch {
		clearPartnerCookies(cookies);
		return false;
	}
}

export async function partnerApi<T>(
	fetcher: ApiFetch,
	cookies: Cookies,
	path: string,
	init: RequestInit = {},
	query?: URLSearchParams | Record<string, string | number | undefined | null>
) {
	const accessToken = cookies.get('partnerAccessToken');
	if (!accessToken) redirect(303, '/login');

	const makeRequest = (token: string) =>
		fetcher(url(path, query), {
			...init,
			headers: {
				accept: 'application/json',
				...(init.body ? { 'content-type': 'application/json' } : {}),
				...init.headers,
				authorization: `Bearer ${token}`
			}
		});

	let response = await makeRequest(accessToken);

	if (response.status === 401) {
		const refreshed = await refreshAccessToken(fetcher, cookies);
		const nextToken = cookies.get('partnerAccessToken');
		if (refreshed && nextToken) response = await makeRequest(nextToken);
	}

	if (response.status === 401) {
		clearPartnerCookies(cookies);
		redirect(303, '/login');
	}

	if (!response.ok) {
		const detail = await safeError(response);
		error(response.status, detail);
	}

	return (await response.json()) as T;
}

export async function tellioRequest<T>(fetcher: ApiFetch, path: string, init: RequestInit = {}) {
	const response = await fetcher(url(path), {
		...init,
		headers: {
			accept: 'application/json',
			...init.headers
		}
	});

	if (!response.ok) {
		const detail = await safeError(response);
		throw new TellioApiError(detail, response.status, path);
	}

	return (await response.json()) as T;
}

async function safeError(response: Response) {
	try {
		const body = await response.json();
		return body.message ?? body.error ?? `Tellio API returned ${response.status}.`;
	} catch {
		return `Tellio API returned ${response.status}.`;
	}
}
