/**
 * Node 25+ ships its own global `localStorage` / `sessionStorage` (Web
 * Storage). Without `--localstorage-file` they are unusable, and because the
 * globals already exist, vitest's jsdom environment does not replace them with
 * jsdom's. Tests touching `window.localStorage` then fail on Node 26 (the
 * release workflow's runtime) while passing on Node 22/24.
 *
 * Re-point both globals at the jsdom window's storage so every Node version
 * behaves like a browser (and like Obsidian's Electron renderer).
 */
// vitest's jsdom environment exposes the JSDOM instance as the global `jsdom`.
const jsdomWindow = (globalThis as { jsdom?: { window: Window } }).jsdom
	?.window;

if (jsdomWindow) {
	for (const name of ["localStorage", "sessionStorage"] as const) {
		Object.defineProperty(globalThis, name, {
			value: jsdomWindow[name],
			configurable: true,
			writable: true,
		});
	}
}
