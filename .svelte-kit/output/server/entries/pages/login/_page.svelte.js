import { c as create_ssr_component, d as add_attribute, e as escape } from "../../../chunks/ssr.js";
import "../../../chunks/logger.js";
import { s as site } from "../../../chunks/config.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let email;
  let password;
  return `${$$result.head += `<!-- HEAD_svelte-1p7sio1_START -->${$$result.title = `<title>Login | ${escape(site.name)}</title>`, ""}<!-- HEAD_svelte-1p7sio1_END -->`, ""} <div class="max-w-md mx-auto"><h1 class="text-3xl font-bold mb-2" data-svelte-h="svelte-1yuofvu">Login</h1> <p class="mb-6 text-gray-600" data-svelte-h="svelte-1agfbya">Login to your account to access more features</p> <form class="space-y-4">${``} <div><label class="block mb-1 font-medium" for="email" data-svelte-h="svelte-18l4ffq">Email</label> <input id="email" type="email" placeholder="email@example.com" class="w-full border rounded px-3 py-2" required${add_attribute("value", email, 0)}></div> <div><label class="block mb-1 font-medium" for="password" data-svelte-h="svelte-t0lq1a">Password</label> <input id="password" type="password" placeholder="Password" class="w-full border rounded px-3 py-2" required${add_attribute("value", password, 0)}></div> <div class="pt-4" data-svelte-h="svelte-vbkeja"><button type="submit" class="border rounded px-4 py-2 w-full">Login</button></div></form></div>`;
});
export {
  Page as default
};
