import type { SafePartner } from '$lib/types';

const PARTNER_SESSION_TTL_MS = 60_000;

type PartnerSessionCacheEntry = {
	partner: SafePartner;
	expiresAt: number;
};

const partnerSessionCache = new Map<string, PartnerSessionCacheEntry>();

export function getCachedPartner(accessToken: string) {
	const entry = partnerSessionCache.get(accessToken);

	if (!entry) return null;
	if (entry.expiresAt <= Date.now()) {
		partnerSessionCache.delete(accessToken);
		return null;
	}

	return entry.partner;
}

export function cachePartner(accessToken: string, partner: SafePartner) {
	partnerSessionCache.set(accessToken, {
		partner,
		expiresAt: Date.now() + PARTNER_SESSION_TTL_MS
	});
}

export function clearCachedPartner(accessToken: string | undefined) {
	if (accessToken) partnerSessionCache.delete(accessToken);
}
