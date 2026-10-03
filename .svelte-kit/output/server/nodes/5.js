

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/projects/_id_/_page.svelte.js')).default;
export const universal = {
  "ssr": false
};
export const universal_id = "src/routes/projects/[id]/+page.ts";
export const imports = ["_app/immutable/nodes/5.qBcWoMfr.js","_app/immutable/chunks/COXAT57k.js","_app/immutable/chunks/C10pmSNv.js","_app/immutable/chunks/B7wYjlU6.js","_app/immutable/chunks/IHki7fMi.js","_app/immutable/chunks/BU2X0-aN.js","_app/immutable/chunks/QfN1ckYi.js","_app/immutable/chunks/iwm8j8l2.js","_app/immutable/chunks/B2zjQmow.js"];
export const stylesheets = ["_app/immutable/assets/2.NfY24SSc.css"];
export const fonts = [];
