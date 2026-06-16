import type { LayoutServerLoad } from './$types';

const publicPrefixes = ['/login'];

export const load: LayoutServerLoad = async ({ locals, url }) => {
	if (publicPrefixes.some((path) => url.pathname.startsWith(path))) {
		return { partner: null };
	}

	return { partner: locals.partner ?? null };
};
