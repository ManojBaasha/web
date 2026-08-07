export const index = 1;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/1.BeFGzgn5.js',
	'_app/immutable/chunks/Bit1RA6o.js',
	'_app/immutable/chunks/C5IiiZmU.js',
	'_app/immutable/chunks/C_UJE8LN.js',
	'_app/immutable/chunks/AlmPwU5B.js',
	'_app/immutable/chunks/BRf0lue5.js',
	'_app/immutable/chunks/6NMT5Jx8.js'
];
export const stylesheets = [];
export const fonts = [];
