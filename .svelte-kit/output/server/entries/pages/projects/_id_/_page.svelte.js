import { c as create_ssr_component, l as subscribe, e as escape, n as each } from "../../../../chunks/ssr.js";
import { p as page } from "../../../../chunks/stores.js";
import { p as projectsState, c as cardsSimpleRecordState, w as workflowState, f as fetchStatus } from "../../../../chunks/stores2.js";
import { p as pb } from "../../../../chunks/logger.js";
const css = {
  code: ".loading.svelte-mmc3g1,.empty.svelte-mmc3g1{padding:2rem 0;font-size:0.875rem}.error.svelte-mmc3g1{padding:2rem 0;font-size:0.875rem}.board.svelte-mmc3g1{margin-bottom:2.5rem}.board-header.svelte-mmc3g1{display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem}.board-title.svelte-mmc3g1{font-size:1.25rem;font-weight:600}.add-card.svelte-mmc3g1{font-size:0.875rem;padding:0.25rem 0.75rem;border:1px solid #ccc;border-radius:4px}.add-card.svelte-mmc3g1:hover{background:#f5f5f5;text-decoration:none}.columns.svelte-mmc3g1{display:flex;gap:0.75rem;overflow-x:auto;padding-bottom:0.5rem}.column.svelte-mmc3g1{flex:1;min-width:180px;max-width:280px;border:1px solid #e5e5e5;border-radius:4px;background:#fafafa}.column-header.svelte-mmc3g1{padding:0.5rem 0.75rem;border-bottom:1px solid #e5e5e5;font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.025em;display:flex;justify-content:space-between;align-items:center}.count.svelte-mmc3g1{font-weight:400;font-size:0.75rem;opacity:0.6}.column-body.svelte-mmc3g1{padding:0.5rem;display:flex;flex-direction:column;gap:0.375rem;min-height:2rem}.card.svelte-mmc3g1{display:block;padding:0.5rem 0.625rem;border:1px solid #e5e5e5;border-radius:3px;background:white;font-size:0.8125rem}.card.svelte-mmc3g1:hover{border-color:#ccc;text-decoration:none}.card-title.svelte-mmc3g1{display:block;font-weight:500}.card-meta.svelte-mmc3g1{display:block;font-size:0.6875rem;opacity:0.6;margin-top:0.25rem}",
  map: '{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script lang=\\"ts\\">import { onMount } from \\"svelte\\";\\nimport { page } from \\"$app/stores\\";\\nimport { getCardsSimpleList } from \\"$lib/hooks/cards\\";\\nimport { getProjects, getWorkflows } from \\"$lib/hooks/projects\\";\\nimport {\\n  fetchStatus,\\n  cardsSimpleRecordState,\\n  projectsState,\\n  workflowState\\n} from \\"$lib/app/stores\\";\\nimport { pb } from \\"$lib/pocketbase\\";\\nlet projectId = \\"\\";\\nlet boardName = \\"\\";\\nlet columns = [];\\n$: isLoggedIn = pb.authStore.isValid;\\n$: embed = $page.url.searchParams.get(\\"embed\\") === \\"true\\";\\n$: projectId = $page.params.id;\\nonMount(async () => {\\n  await Promise.all([getCardsSimpleList(), getProjects(), getWorkflows()]);\\n});\\n$: if ($cardsSimpleRecordState.status === fetchStatus.success && $projectsState.status === fetchStatus.success && $workflowState.status === fetchStatus.success) {\\n  const project = ($projectsState.data || []).find((p) => p.id === projectId);\\n  if (project) {\\n    boardName = project.name;\\n    const workflow = ($workflowState.data || []).find((w) => w.id === project.workflow);\\n    const statuses = workflow?.statuses || [];\\n    columns = statuses.slice().sort((a, b) => (a.position || 0) - (b.position || 0)).map((s) => ({\\n      name: s.name,\\n      position: s.position || 0,\\n      cards: []\\n    }));\\n    const columnMap = new Map(columns.map((c) => [c.name, c]));\\n    for (const card of $cardsSimpleRecordState.data || []) {\\n      if (card.project !== project.name) continue;\\n      const col = columnMap.get(card.status || \\"\\");\\n      if (col) {\\n        col.cards.push(card);\\n      }\\n    }\\n  }\\n}\\nlet isLoading = true;\\n$: isLoading = $projectsState.status === fetchStatus.loading || $projectsState.status === fetchStatus.idle;\\n$: projectNotFound = $projectsState.status === fetchStatus.success && !($projectsState.data || []).find((p) => p.id === projectId);\\n<\/script>\\n\\n{#if isLoading}\\n\\t<p class=\\"loading\\">Loading...</p>\\n{:else if $projectsState.status === fetchStatus.error}\\n\\t<p class=\\"error\\">Error: {$projectsState.errorMessage}</p>\\n{:else if projectNotFound}\\n\\t<p class=\\"empty\\">Project not found.</p>\\n{:else}\\n\\t<section class=\\"board\\">\\n\\t\\t<div class=\\"board-header\\">\\n\\t\\t\\t<h2 class=\\"board-title\\">{boardName}</h2>\\n\\t\\t\\t{#if isLoggedIn && !embed}\\n\\t\\t\\t\\t<a href=\\"/cards?project={boardName}\\" class=\\"add-card\\">+ Add card</a>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\t\\t<div class=\\"columns\\">\\n\\t\\t\\t{#each columns as col}\\n\\t\\t\\t\\t<div class=\\"column\\">\\n\\t\\t\\t\\t\\t<div class=\\"column-header\\">\\n\\t\\t\\t\\t\\t\\t<span>{col.name}</span>\\n\\t\\t\\t\\t\\t\\t<span class=\\"count\\">{col.cards.length}</span>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t<div class=\\"column-body\\">\\n\\t\\t\\t\\t\\t\\t{#each col.cards as card}\\n\\t\\t\\t\\t\\t\\t\\t<a href=\\"/cards?cardId={card.card}\\" class=\\"card\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t<span class=\\"card-title\\">{card.title}</span>\\n\\t\\t\\t\\t\\t\\t\\t\\t{#if card.category}\\n\\t\\t\\t\\t\\t\\t\\t\\t\\t<span class=\\"card-meta\\">{card.category}</span>\\n\\t\\t\\t\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t\\t\\t\\t</a>\\n\\t\\t\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/each}\\n\\t\\t</div>\\n\\t</section>\\n{/if}\\n\\n<style>\\n\\t.loading,\\n\\t.empty {\\n\\t\\tpadding: 2rem 0;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.error {\\n\\t\\tpadding: 2rem 0;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.board {\\n\\t\\tmargin-bottom: 2.5rem;\\n\\t}\\n\\t.board-header {\\n\\t\\tdisplay: flex;\\n\\t\\tjustify-content: space-between;\\n\\t\\talign-items: center;\\n\\t\\tmargin-bottom: 0.75rem;\\n\\t}\\n\\t.board-title {\\n\\t\\tfont-size: 1.25rem;\\n\\t\\tfont-weight: 600;\\n\\t}\\n\\t.add-card {\\n\\t\\tfont-size: 0.875rem;\\n\\t\\tpadding: 0.25rem 0.75rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t}\\n\\t.add-card:hover {\\n\\t\\tbackground: #f5f5f5;\\n\\t\\ttext-decoration: none;\\n\\t}\\n\\t.columns {\\n\\t\\tdisplay: flex;\\n\\t\\tgap: 0.75rem;\\n\\t\\toverflow-x: auto;\\n\\t\\tpadding-bottom: 0.5rem;\\n\\t}\\n\\t.column {\\n\\t\\tflex: 1;\\n\\t\\tmin-width: 180px;\\n\\t\\tmax-width: 280px;\\n\\t\\tborder: 1px solid #e5e5e5;\\n\\t\\tborder-radius: 4px;\\n\\t\\tbackground: #fafafa;\\n\\t}\\n\\t.column-header {\\n\\t\\tpadding: 0.5rem 0.75rem;\\n\\t\\tborder-bottom: 1px solid #e5e5e5;\\n\\t\\tfont-size: 0.75rem;\\n\\t\\tfont-weight: 600;\\n\\t\\ttext-transform: uppercase;\\n\\t\\tletter-spacing: 0.025em;\\n\\t\\tdisplay: flex;\\n\\t\\tjustify-content: space-between;\\n\\t\\talign-items: center;\\n\\t}\\n\\t.count {\\n\\t\\tfont-weight: 400;\\n\\t\\tfont-size: 0.75rem;\\n\\t\\topacity: 0.6;\\n\\t}\\n\\t.column-body {\\n\\t\\tpadding: 0.5rem;\\n\\t\\tdisplay: flex;\\n\\t\\tflex-direction: column;\\n\\t\\tgap: 0.375rem;\\n\\t\\tmin-height: 2rem;\\n\\t}\\n\\t.card {\\n\\t\\tdisplay: block;\\n\\t\\tpadding: 0.5rem 0.625rem;\\n\\t\\tborder: 1px solid #e5e5e5;\\n\\t\\tborder-radius: 3px;\\n\\t\\tbackground: white;\\n\\t\\tfont-size: 0.8125rem;\\n\\t}\\n\\t.card:hover {\\n\\t\\tborder-color: #ccc;\\n\\t\\ttext-decoration: none;\\n\\t}\\n\\t.card-title {\\n\\t\\tdisplay: block;\\n\\t\\tfont-weight: 500;\\n\\t}\\n\\t.card-meta {\\n\\t\\tdisplay: block;\\n\\t\\tfont-size: 0.6875rem;\\n\\t\\topacity: 0.6;\\n\\t\\tmargin-top: 0.25rem;\\n\\t}\\n</style>\\n"],"names":[],"mappings":"AAoFC,sBAAQ,CACR,oBAAO,CACN,OAAO,CAAE,IAAI,CAAC,CAAC,CACf,SAAS,CAAE,QACZ,CACA,oBAAO,CACN,OAAO,CAAE,IAAI,CAAC,CAAC,CACf,SAAS,CAAE,QACZ,CACA,oBAAO,CACN,aAAa,CAAE,MAChB,CACA,2BAAc,CACb,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,aAAa,CAC9B,WAAW,CAAE,MAAM,CACnB,aAAa,CAAE,OAChB,CACA,0BAAa,CACZ,SAAS,CAAE,OAAO,CAClB,WAAW,CAAE,GACd,CACA,uBAAU,CACT,SAAS,CAAE,QAAQ,CACnB,OAAO,CAAE,OAAO,CAAC,OAAO,CACxB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAChB,CACA,uBAAS,MAAO,CACf,UAAU,CAAE,OAAO,CACnB,eAAe,CAAE,IAClB,CACA,sBAAS,CACR,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,OAAO,CACZ,UAAU,CAAE,IAAI,CAChB,cAAc,CAAE,MACjB,CACA,qBAAQ,CACP,IAAI,CAAE,CAAC,CACP,SAAS,CAAE,KAAK,CAChB,SAAS,CAAE,KAAK,CAChB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,aAAa,CAAE,GAAG,CAClB,UAAU,CAAE,OACb,CACA,4BAAe,CACd,OAAO,CAAE,MAAM,CAAC,OAAO,CACvB,aAAa,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CAChC,SAAS,CAAE,OAAO,CAClB,WAAW,CAAE,GAAG,CAChB,cAAc,CAAE,SAAS,CACzB,cAAc,CAAE,OAAO,CACvB,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,aAAa,CAC9B,WAAW,CAAE,MACd,CACA,oBAAO,CACN,WAAW,CAAE,GAAG,CAChB,SAAS,CAAE,OAAO,CAClB,OAAO,CAAE,GACV,CACA,0BAAa,CACZ,OAAO,CAAE,MAAM,CACf,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,GAAG,CAAE,QAAQ,CACb,UAAU,CAAE,IACb,CACA,mBAAM,CACL,OAAO,CAAE,KAAK,CACd,OAAO,CAAE,MAAM,CAAC,QAAQ,CACxB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,aAAa,CAAE,GAAG,CAClB,UAAU,CAAE,KAAK,CACjB,SAAS,CAAE,SACZ,CACA,mBAAK,MAAO,CACX,YAAY,CAAE,IAAI,CAClB,eAAe,CAAE,IAClB,CACA,yBAAY,CACX,OAAO,CAAE,KAAK,CACd,WAAW,CAAE,GACd,CACA,wBAAW,CACV,OAAO,CAAE,KAAK,CACd,SAAS,CAAE,SAAS,CACpB,OAAO,CAAE,GAAG,CACZ,UAAU,CAAE,OACb"}'
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let isLoggedIn;
  let embed;
  let projectNotFound;
  let $projectsState, $$unsubscribe_projectsState;
  let $cardsSimpleRecordState, $$unsubscribe_cardsSimpleRecordState;
  let $workflowState, $$unsubscribe_workflowState;
  let $page, $$unsubscribe_page;
  $$unsubscribe_projectsState = subscribe(projectsState, (value) => $projectsState = value);
  $$unsubscribe_cardsSimpleRecordState = subscribe(cardsSimpleRecordState, (value) => $cardsSimpleRecordState = value);
  $$unsubscribe_workflowState = subscribe(workflowState, (value) => $workflowState = value);
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let projectId = "";
  let boardName = "";
  let columns = [];
  let isLoading = true;
  $$result.css.add(css);
  isLoggedIn = pb.authStore.isValid;
  embed = $page.url.searchParams.get("embed") === "true";
  projectId = $page.params.id;
  {
    if ($cardsSimpleRecordState.status === fetchStatus.success && $projectsState.status === fetchStatus.success && $workflowState.status === fetchStatus.success) {
      const project = ($projectsState.data || []).find((p) => p.id === projectId);
      if (project) {
        boardName = project.name;
        const workflow = ($workflowState.data || []).find((w) => w.id === project.workflow);
        const statuses = workflow?.statuses || [];
        columns = statuses.slice().sort((a, b) => (a.position || 0) - (b.position || 0)).map((s) => ({
          name: s.name,
          position: s.position || 0,
          cards: []
        }));
        const columnMap = new Map(columns.map((c) => [c.name, c]));
        for (const card of $cardsSimpleRecordState.data || []) {
          if (card.project !== project.name) continue;
          const col = columnMap.get(card.status || "");
          if (col) {
            col.cards.push(card);
          }
        }
      }
    }
  }
  isLoading = $projectsState.status === fetchStatus.loading || $projectsState.status === fetchStatus.idle;
  projectNotFound = $projectsState.status === fetchStatus.success && !($projectsState.data || []).find((p) => p.id === projectId);
  $$unsubscribe_projectsState();
  $$unsubscribe_cardsSimpleRecordState();
  $$unsubscribe_workflowState();
  $$unsubscribe_page();
  return `${isLoading ? `<p class="loading svelte-mmc3g1" data-svelte-h="svelte-1m6gtj">Loading...</p>` : `${$projectsState.status === fetchStatus.error ? `<p class="error svelte-mmc3g1">Error: ${escape($projectsState.errorMessage)}</p>` : `${projectNotFound ? `<p class="empty svelte-mmc3g1" data-svelte-h="svelte-bhn80g">Project not found.</p>` : `<section class="board svelte-mmc3g1"><div class="board-header svelte-mmc3g1"><h2 class="board-title svelte-mmc3g1">${escape(boardName)}</h2> ${isLoggedIn && !embed ? `<a href="${"/cards?project=" + escape(boardName, true)}" class="add-card svelte-mmc3g1">+ Add card</a>` : ``}</div> <div class="columns svelte-mmc3g1">${each(columns, (col) => {
    return `<div class="column svelte-mmc3g1"><div class="column-header svelte-mmc3g1"><span>${escape(col.name)}</span> <span class="count svelte-mmc3g1">${escape(col.cards.length)}</span></div> <div class="column-body svelte-mmc3g1">${each(col.cards, (card) => {
      return `<a href="${"/cards?cardId=" + escape(card.card, true)}" class="card svelte-mmc3g1"><span class="card-title svelte-mmc3g1">${escape(card.title)}</span> ${card.category ? `<span class="card-meta svelte-mmc3g1">${escape(card.category)}</span>` : ``} </a>`;
    })}</div> </div>`;
  })}</div></section>`}`}`}`;
});
export {
  Page as default
};
