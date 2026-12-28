// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals { account?: { name: string; owner: string } }
		// interface PageData {}
		interface PageState { fromSowing?: boolean }
		// interface Platform {}
	}
}

export {};
