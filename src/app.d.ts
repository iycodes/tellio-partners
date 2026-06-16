// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			partner?: import('$lib/types').SafePartner;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
