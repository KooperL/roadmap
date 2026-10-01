import { c as create_ssr_component, l as subscribe, e as escape, d as add_attribute, n as each } from "../../../chunks/ssr.js";
import { p as page, g as goto } from "../../../chunks/stores2.js";
import { u as updateCardState, f as fetchStatus, a as cardCategoryState, b as cardShallowHistoryState, d as deleteCardState, e as createCardState, p as projectsState, g as usersState } from "../../../chunks/stores.js";
import { l as logger, p as pb } from "../../../chunks/logger.js";
import { a as toast } from "../../../chunks/toast.js";
function hashCode(str) {
  let hash = 0;
  for (let i = 0, len = str.length; i < len; i++) {
    let chr = str.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0;
  }
  return hash;
}
const getFirstOrNull = async (collection, filter, options = {}) => {
  try {
    return await pb.collection(collection).getFirstListItem(filter, options);
  } catch (e) {
    if (e.status === 404) return null;
    throw e;
  }
};
const getCardShallowHistory = async (cardId) => {
  try {
    logger.info("getCardShallowHistory hook", "Hook called");
    cardShallowHistoryState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: void 0,
      data: void 0
    }));
    const [card, title, body, assignee, category, priority, status, meta, comment] = await Promise.all([
      pb.collection("card").getOne(cardId),
      getFirstOrNull("title_tracked", `card = "${cardId}"`, { sort: "-created" }),
      getFirstOrNull("body_tracked", `card = "${cardId}"`, { sort: "-created" }),
      getFirstOrNull("assignee_tracked", `card = "${cardId}"`, { sort: "-created" }),
      getFirstOrNull("category_tracked", `card = "${cardId}"`, { sort: "-created", expand: "value" }),
      getFirstOrNull("priority_tracked", `card = "${cardId}"`, { sort: "-created" }),
      getFirstOrNull("status_tracked", `card = "${cardId}"`, { sort: "-created", expand: "value" }),
      pb.collection("meta_tracked").getFullList({ sort: "-created", filter: `card = "${cardId}"` }),
      pb.collection("comment_tracked").getFullList({ sort: "-created", filter: `card = "${cardId}"`, expand: "user" })
    ]);
    const tagsObj = {};
    meta.forEach((row) => {
      if (row.type === "label") return;
      if (row.action === "add") tagsObj[row.value] = true;
      if (row.action === "remove") delete tagsObj[row.value];
    });
    const commentsObj = {};
    comment.forEach((row) => {
      const hash = hashCode(row.value);
      if (row.action === "add") commentsObj[hash] = row;
      if (row.action === "remove") delete commentsObj[hash];
    });
    cardShallowHistoryState.update((state) => ({
      errorMessage: void 0,
      status: fetchStatus.success,
      data: {
        id: card.id,
        created: card.created,
        project: card.project,
        title: title?.value,
        body: body?.value,
        assignee: assignee?.assignee,
        category: category?.expand?.value?.name,
        priority: priority?.value,
        status: status?.expand?.value?.name,
        tags: Object.keys(tagsObj),
        comments: Object.values(commentsObj)
      }
    }));
    logger.debug("getCardShallowHistory hook", "Card fetched");
  } catch (e) {
    logger.error("getCardShallowHistory hook", e.message);
    cardShallowHistoryState.update((state) => ({
      status: fetchStatus.error,
      data: void 0,
      errorMessage: e.message
    }));
  }
};
const resetCreateCard = () => {
  logger.info("resetCreateCard hook", "Hook called");
  createCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetDeleteCard = () => {
  logger.info("resetDeleteCard hook", "Hook called");
  deleteCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardTitle = () => {
  logger.info("resetUpdateCardTitle hook", "Hook called");
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardAssignee = () => {
  logger.info("resetUpdateCardAssignee hook", "Hook called");
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardBody = () => {
  logger.info("resetUpdateCardBody hook", "Hook called");
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardStatus = () => {
  logger.info("resetUpdateCardStatus hook", "Hook called");
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardPriority = () => {
  logger.info("resetUpdateCardPriority hook", "Hook called");
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardCategory = () => {
  logger.info("resetUpdateCardCategory hook", "Hook called");
  cardCategoryState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const resetUpdateCardTags = () => {
  logger.info("resetUpdateCardTags hook", "Hook called");
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: void 0,
    data: void 0
  }));
};
const css = {
  code: ".loading.svelte-rzaow1.svelte-rzaow1,.error.svelte-rzaow1.svelte-rzaow1{padding:2rem;text-align:center}.error.svelte-rzaow1 a.svelte-rzaow1{display:inline-block;margin-top:1rem;padding:0.5rem 1rem;border:1px solid #ccc;border-radius:4px}.card-detail.svelte-rzaow1.svelte-rzaow1{max-width:800px;margin:0 auto}.page-title.svelte-rzaow1.svelte-rzaow1{font-size:1.5rem;font-weight:600;margin-bottom:1.5rem}.header.svelte-rzaow1.svelte-rzaow1{display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem}.back.svelte-rzaow1.svelte-rzaow1{font-size:0.875rem}.delete-btn.svelte-rzaow1.svelte-rzaow1{padding:0.5rem 1rem;border:1px solid #dc2626;background:white;color:#dc2626;border-radius:4px;cursor:pointer}.delete-btn.svelte-rzaow1.svelte-rzaow1:hover{background:#dc2626;color:white}.confirm-delete.svelte-rzaow1.svelte-rzaow1{padding:1rem;border:1px solid #dc2626;border-radius:4px;margin-bottom:1.5rem;background:#fef2f2}.confirm-actions.svelte-rzaow1.svelte-rzaow1{display:flex;gap:0.5rem;margin-top:1rem}.confirm-actions.svelte-rzaow1 button.svelte-rzaow1{padding:0.5rem 1rem;border-radius:4px;cursor:pointer}.cancel.svelte-rzaow1.svelte-rzaow1{border:1px solid #ccc;background:white}.confirm.svelte-rzaow1.svelte-rzaow1{border:1px solid #dc2626;background:#dc2626;color:white}.field.svelte-rzaow1.svelte-rzaow1{margin-bottom:1.5rem}.field.svelte-rzaow1 label.svelte-rzaow1{display:block;font-weight:600;margin-bottom:0.5rem;font-size:0.875rem}.field.svelte-rzaow1 select.svelte-rzaow1,.field.svelte-rzaow1 input[type='text'].svelte-rzaow1,.field.svelte-rzaow1 textarea.svelte-rzaow1{width:100%;padding:0.5rem;border:1px solid #ccc;border-radius:4px;font-family:inherit;font-size:0.875rem}.field.svelte-rzaow1 textarea.svelte-rzaow1{resize:vertical}.field-row.svelte-rzaow1.svelte-rzaow1{display:grid;grid-template-columns:1fr 1fr;gap:1rem}@media(max-width: 600px){.field-row.svelte-rzaow1.svelte-rzaow1{grid-template-columns:1fr}}.value-row.svelte-rzaow1.svelte-rzaow1{display:flex;justify-content:space-between;align-items:center;padding:0.5rem;border:1px solid #e5e5e5;border-radius:4px;min-height:2.5rem}.value.svelte-rzaow1.svelte-rzaow1{flex:1}.edit-btn.svelte-rzaow1.svelte-rzaow1{padding:0.25rem 0.75rem;border:1px solid #ccc;background:white;border-radius:4px;cursor:pointer;font-size:0.875rem;flex-shrink:0}.edit-btn.svelte-rzaow1.svelte-rzaow1:hover{background:#f5f5f5}.edit-row.svelte-rzaow1.svelte-rzaow1{display:flex;flex-direction:column;gap:0.5rem}.edit-row.svelte-rzaow1 input.svelte-rzaow1,.edit-row.svelte-rzaow1 textarea.svelte-rzaow1,.edit-row.svelte-rzaow1 select.svelte-rzaow1{padding:0.5rem;border:1px solid #ccc;border-radius:4px;font-family:inherit}.edit-row.svelte-rzaow1 textarea.svelte-rzaow1{resize:vertical}.edit-actions.svelte-rzaow1.svelte-rzaow1{display:flex;gap:0.5rem}.edit-actions.svelte-rzaow1 button.svelte-rzaow1{padding:0.5rem 1rem;border:1px solid #ccc;background:white;border-radius:4px;cursor:pointer}.edit-actions.svelte-rzaow1 button.svelte-rzaow1:first-child{background:#000;color:white;border-color:#000}.tags.svelte-rzaow1.svelte-rzaow1{display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center}.tag.svelte-rzaow1.svelte-rzaow1{display:inline-flex;align-items:center;gap:0.25rem;padding:0.25rem 0.5rem;border:1px solid #ccc;border-radius:4px;font-size:0.875rem;background:#f5f5f5}.remove-tag.svelte-rzaow1.svelte-rzaow1{background:none;border:none;cursor:pointer;font-size:1rem;line-height:1;padding:0;color:#666}.remove-tag.svelte-rzaow1.svelte-rzaow1:hover{color:#dc2626}.tags.svelte-rzaow1 input.svelte-rzaow1{padding:0.25rem 0.5rem;border:1px solid #ccc;border-radius:4px;font-size:0.875rem;min-width:100px}.comments-section.svelte-rzaow1.svelte-rzaow1{margin-top:2rem;padding-top:2rem;border-top:1px solid #e5e5e5}.comments-section.svelte-rzaow1 h3.svelte-rzaow1{margin-bottom:1rem;font-size:1.125rem}.comments.svelte-rzaow1.svelte-rzaow1{margin-bottom:1.5rem}.comment.svelte-rzaow1.svelte-rzaow1{padding:1rem;border:1px solid #e5e5e5;border-radius:4px;margin-bottom:0.75rem}.comment-header.svelte-rzaow1.svelte-rzaow1{display:flex;justify-content:space-between;margin-bottom:0.5rem;font-size:0.875rem}.comment-author.svelte-rzaow1.svelte-rzaow1{font-weight:600}.comment-date.svelte-rzaow1.svelte-rzaow1{color:#666}.comment-body.svelte-rzaow1.svelte-rzaow1{font-size:0.9375rem}.no-comments.svelte-rzaow1.svelte-rzaow1{color:#666;font-size:0.875rem}.add-comment.svelte-rzaow1.svelte-rzaow1{display:flex;flex-direction:column;gap:0.5rem}.add-comment.svelte-rzaow1 textarea.svelte-rzaow1{padding:0.5rem;border:1px solid #ccc;border-radius:4px;font-family:inherit;resize:vertical}.add-comment.svelte-rzaow1 button.svelte-rzaow1{align-self:flex-end;padding:0.5rem 1rem;border:1px solid #000;background:#000;color:white;border-radius:4px;cursor:pointer}.add-comment.svelte-rzaow1 button.svelte-rzaow1:disabled{opacity:0.5;cursor:not-allowed}.form-actions.svelte-rzaow1.svelte-rzaow1{display:flex;justify-content:flex-end;gap:0.5rem;padding-top:1rem;border-top:1px solid #e5e5e5}.btn.svelte-rzaow1.svelte-rzaow1{padding:0.5rem 1rem;border:1px solid #ccc;background:white;border-radius:4px;cursor:pointer;font-size:0.875rem}.btn-primary.svelte-rzaow1.svelte-rzaow1{background:#000;color:white;border-color:#000}.btn-primary.svelte-rzaow1.svelte-rzaow1:disabled{opacity:0.5;cursor:not-allowed}",
  map: `{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script lang=\\"ts\\">import { onMount } from \\"svelte\\";\\nimport { goto } from \\"$app/navigation\\";\\nimport { page } from \\"$app/stores\\";\\nimport {\\n  getCardShallowHistory,\\n  updateCardTitle,\\n  updateCardBody,\\n  updateCardAssignee,\\n  updateCardStatus,\\n  updateCardPriority,\\n  updateCardCategory,\\n  updateCardTags,\\n  cardCreateComment,\\n  deleteCard,\\n  createCard,\\n  resetUpdateCardTitle,\\n  resetUpdateCardBody,\\n  resetUpdateCardAssignee,\\n  resetUpdateCardStatus,\\n  resetUpdateCardPriority,\\n  resetUpdateCardCategory,\\n  resetUpdateCardTags,\\n  resetDeleteCard,\\n  resetCreateCard\\n} from \\"$lib/hooks/cards\\";\\nimport { getUsers } from \\"$lib/hooks/users\\";\\nimport { getProjects } from \\"$lib/hooks/projects\\";\\nimport {\\n  cardShallowHistoryState,\\n  updateCardState,\\n  deleteCardState,\\n  createCardState,\\n  usersState,\\n  projectsState,\\n  fetchStatus\\n} from \\"$lib/app/stores\\";\\nimport { toast } from \\"$lib/app/toast\\";\\nimport { pb } from \\"$lib/pocketbase\\";\\nlet cardId = \\"\\";\\nlet editingField = null;\\nlet editValue = \\"\\";\\nlet newComment = \\"\\";\\nlet showDeleteConfirm = false;\\nlet isCreating = false;\\nlet newCard = {\\n  title: \\"\\",\\n  body: \\"\\",\\n  assignee: \\"\\",\\n  status: \\"\\",\\n  priority: \\"4\\",\\n  category: \\"\\",\\n  tags: [],\\n  project: \\"\\"\\n};\\nlet newTagInput = \\"\\";\\n$: cardId = $page.url.searchParams.get(\\"cardId\\") || \\"\\";\\n$: isSuperUser = pb.authStore.model?.isSuperuser || false;\\n$: isLoggedIn = pb.authStore.isValid;\\n$: card = $cardShallowHistoryState.data;\\n$: users = $usersState.data || [];\\n$: projects = $projectsState.data || [];\\n$: assigneeName = card?.assignee ? users.find((u) => u.id === card.assignee)?.name || card.assignee : \\"Unassigned\\";\\n$: selectedProject = projects.find((p) => p.id === newCard.project);\\n$: statusOptions = (selectedProject?.expand?.workflow?.expand?.statuses || []).map((s) => ({\\n  value: s.id,\\n  name: s.name\\n}));\\n$: categoryOptions = (selectedProject?.expand?.workflow?.expand?.categories || []).map(\\n  (c) => ({\\n    value: c.id,\\n    name: c.name\\n  })\\n);\\nonMount(async () => {\\n  if (!cardId) {\\n    if (!isLoggedIn) {\\n      toast.error(\\"Access denied\\");\\n      goto(\\"/\\");\\n      return;\\n    }\\n    isCreating = true;\\n    await Promise.all([getProjects(), getUsers()]);\\n    return;\\n  }\\n  await Promise.all([getCardShallowHistory(cardId), getUsers()]);\\n});\\n$: if ($updateCardState.status === fetchStatus.success) {\\n  toast.success(\\"Card updated\\");\\n  resetUpdateCardTitle();\\n  resetUpdateCardBody();\\n  resetUpdateCardAssignee();\\n  resetUpdateCardStatus();\\n  resetUpdateCardPriority();\\n  resetUpdateCardCategory();\\n  resetUpdateCardTags();\\n  getCardShallowHistory(cardId);\\n  editingField = null;\\n}\\n$: if ($updateCardState.status === fetchStatus.error) {\\n  toast.error($updateCardState.errorMessage || \\"Failed to update\\");\\n  resetUpdateCardTitle();\\n  resetUpdateCardBody();\\n  resetUpdateCardAssignee();\\n  resetUpdateCardStatus();\\n  resetUpdateCardPriority();\\n  resetUpdateCardCategory();\\n  resetUpdateCardTags();\\n}\\n$: if ($deleteCardState.status === fetchStatus.success) {\\n  toast.success(\\"Card deleted\\");\\n  resetDeleteCard();\\n  goto(\\"/\\");\\n}\\n$: if ($deleteCardState.status === fetchStatus.error) {\\n  toast.error($deleteCardState.errorMessage || \\"Failed to delete\\");\\n  resetDeleteCard();\\n  showDeleteConfirm = false;\\n}\\n$: if ($createCardState.status === fetchStatus.success) {\\n  toast.success(\\"Card created\\");\\n  resetCreateCard();\\n  goto(\\"/\\");\\n}\\n$: if ($createCardState.status === fetchStatus.error) {\\n  toast.error($createCardState.errorMessage || \\"Failed to create card\\");\\n  resetCreateCard();\\n}\\nfunction startEdit(field, currentValue) {\\n  editingField = field;\\n  editValue = currentValue || \\"\\";\\n}\\nfunction cancelEdit() {\\n  editingField = null;\\n  editValue = \\"\\";\\n}\\nasync function saveEdit() {\\n  if (!cardId || !editValue.trim()) return;\\n  switch (editingField) {\\n    case \\"title\\":\\n      await updateCardTitle(cardId, editValue.trim());\\n      break;\\n    case \\"body\\":\\n      await updateCardBody(cardId, editValue.trim());\\n      break;\\n    case \\"assignee\\":\\n      await updateCardAssignee(cardId, editValue);\\n      break;\\n    case \\"status\\":\\n      await updateCardStatus(cardId, editValue);\\n      break;\\n    case \\"priority\\":\\n      await updateCardPriority(cardId, editValue);\\n      break;\\n    case \\"category\\":\\n      await updateCardCategory(cardId, editValue);\\n      break;\\n  }\\n}\\nasync function handleTagAdd(tag) {\\n  if (!cardId || !tag.trim()) return;\\n  await updateCardTags(cardId, \\"add\\", \\"tag\\", tag.trim());\\n}\\nasync function handleTagRemove(tag) {\\n  if (!cardId) return;\\n  await updateCardTags(cardId, \\"remove\\", \\"tag\\", tag);\\n}\\nfunction handleTagKeydown(e) {\\n  if (e.key === \\"Enter\\") {\\n    const input = e.target;\\n    handleTagAdd(input.value);\\n    input.value = \\"\\";\\n  }\\n}\\nasync function handleAddComment() {\\n  if (!cardId || !newComment.trim()) return;\\n  await cardCreateComment(cardId, newComment.trim());\\n  newComment = \\"\\";\\n  toast.success(\\"Comment added\\");\\n  getCardShallowHistory(cardId);\\n}\\nasync function handleDelete() {\\n  if (!cardId) return;\\n  await deleteCard(cardId);\\n}\\nasync function handleCreateCard() {\\n  if (!newCard.title.trim() || !newCard.project) return;\\n  await createCard({\\n    title: newCard.title.trim(),\\n    body: newCard.body.trim(),\\n    assignee: newCard.assignee,\\n    status: newCard.status,\\n    priority: Number(newCard.priority),\\n    category: newCard.category,\\n    tags: newCard.tags,\\n    project: newCard.project\\n  });\\n}\\nfunction handleNewTagKeydown(e) {\\n  if (e.key === \\"Enter\\") {\\n    const input = e.target;\\n    const val = input.value.trim();\\n    if (val && !newCard.tags.includes(val)) {\\n      newCard.tags = [...newCard.tags, val];\\n    }\\n    input.value = \\"\\";\\n  }\\n}\\nfunction removeNewTag(tag) {\\n  newCard.tags = newCard.tags.filter((t) => t !== tag);\\n}\\nfunction getPriorityLabel(value) {\\n  if (value >= 8) return \\"Critical\\";\\n  if (value >= 6) return \\"High\\";\\n  if (value >= 4) return \\"Medium\\";\\n  return \\"Low\\";\\n}\\n<\/script>\\n\\n{#if isCreating}\\n\\t<!-- Create card form (super users only, no cardId) -->\\n\\t<div class=\\"card-detail\\">\\n\\t\\t<div class=\\"header\\">\\n\\t\\t\\t<a href=\\"/\\" class=\\"back\\">← Back</a>\\n\\t\\t</div>\\n\\t\\t<h1 class=\\"page-title\\">Create Card</h1>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label for=\\"create-project\\">Project *</label>\\n\\t\\t\\t<select id=\\"create-project\\" bind:value={newCard.project}>\\n\\t\\t\\t\\t<option value=\\"\\" disabled>Select project...</option>\\n\\t\\t\\t\\t{#each projects as project}\\n\\t\\t\\t\\t\\t<option value={project.id}>{project.name}</option>\\n\\t\\t\\t\\t{/each}\\n\\t\\t\\t</select>\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label for=\\"create-title\\">Title *</label>\\n\\t\\t\\t<input id=\\"create-title\\" type=\\"text\\" bind:value={newCard.title} placeholder=\\"Card title\\" />\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label for=\\"create-body\\">Description</label>\\n\\t\\t\\t<textarea id=\\"create-body\\" bind:value={newCard.body} rows=\\"4\\" placeholder=\\"Card description\\"\\n\\t\\t\\t></textarea>\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field-row\\">\\n\\t\\t\\t<div class=\\"field\\">\\n\\t\\t\\t\\t<label for=\\"create-status\\">Status</label>\\n\\t\\t\\t\\t<select id=\\"create-status\\" bind:value={newCard.status}>\\n\\t\\t\\t\\t\\t<option value=\\"\\">Select status...</option>\\n\\t\\t\\t\\t\\t{#each statusOptions as opt}\\n\\t\\t\\t\\t\\t\\t<option value={opt.value}>{opt.name}</option>\\n\\t\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t</select>\\n\\t\\t\\t</div>\\n\\n\\t\\t\\t<div class=\\"field\\">\\n\\t\\t\\t\\t<label for=\\"create-priority\\">Priority</label>\\n\\t\\t\\t\\t<select id=\\"create-priority\\" bind:value={newCard.priority}>\\n\\t\\t\\t\\t\\t<option value=\\"3\\">Low</option>\\n\\t\\t\\t\\t\\t<option value=\\"4\\">Medium</option>\\n\\t\\t\\t\\t\\t<option value=\\"6\\">High</option>\\n\\t\\t\\t\\t\\t<option value=\\"8\\">Critical</option>\\n\\t\\t\\t\\t</select>\\n\\t\\t\\t</div>\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field-row\\">\\n\\t\\t\\t<div class=\\"field\\">\\n\\t\\t\\t\\t<label for=\\"create-category\\">Category</label>\\n\\t\\t\\t\\t<select id=\\"create-category\\" bind:value={newCard.category}>\\n\\t\\t\\t\\t\\t<option value=\\"\\">Select category...</option>\\n\\t\\t\\t\\t\\t{#each categoryOptions as opt}\\n\\t\\t\\t\\t\\t\\t<option value={opt.value}>{opt.name}</option>\\n\\t\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t</select>\\n\\t\\t\\t</div>\\n\\n\\t\\t\\t<div class=\\"field\\">\\n\\t\\t\\t\\t<label for=\\"create-assignee\\">Assignee</label>\\n\\t\\t\\t\\t<select id=\\"create-assignee\\" bind:value={newCard.assignee}>\\n\\t\\t\\t\\t\\t<option value=\\"\\">Unassigned</option>\\n\\t\\t\\t\\t\\t{#each users as user}\\n\\t\\t\\t\\t\\t\\t<option value={user.id}>{user.name || user.email}</option>\\n\\t\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t</select>\\n\\t\\t\\t</div>\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Tags</label>\\n\\t\\t\\t<div class=\\"tags\\">\\n\\t\\t\\t\\t{#each newCard.tags as tag}\\n\\t\\t\\t\\t\\t<span class=\\"tag\\">\\n\\t\\t\\t\\t\\t\\t{tag}\\n\\t\\t\\t\\t\\t\\t<button class=\\"remove-tag\\" on:click={() => removeNewTag(tag)}>×</button>\\n\\t\\t\\t\\t\\t</span>\\n\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t<input type=\\"text\\" placeholder=\\"Add tag...\\" on:keydown={handleNewTagKeydown} />\\n\\t\\t\\t</div>\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"form-actions\\">\\n\\t\\t\\t<a href=\\"/\\" class=\\"btn\\">Cancel</a>\\n\\t\\t\\t<button\\n\\t\\t\\t\\tclass=\\"btn btn-primary\\"\\n\\t\\t\\t\\tdisabled={!newCard.title.trim() ||\\n\\t\\t\\t\\t\\t!newCard.project ||\\n\\t\\t\\t\\t\\t$createCardState.status === fetchStatus.loading}\\n\\t\\t\\t\\ton:click={handleCreateCard}\\n\\t\\t\\t>\\n\\t\\t\\t\\t{#if $createCardState.status === fetchStatus.loading}\\n\\t\\t\\t\\t\\tCreating...\\n\\t\\t\\t\\t{:else}\\n\\t\\t\\t\\t\\tCreate Card\\n\\t\\t\\t\\t{/if}\\n\\t\\t\\t</button>\\n\\t\\t</div>\\n\\t</div>\\n{:else if $cardShallowHistoryState.status === fetchStatus.loading}\\n\\t<div class=\\"loading\\">Loading card...</div>\\n{:else if $cardShallowHistoryState.status === fetchStatus.error}\\n\\t<div class=\\"error\\">\\n\\t\\t<p>Error: {$cardShallowHistoryState.errorMessage}</p>\\n\\t\\t<a href=\\"/\\">Go back</a>\\n\\t</div>\\n{:else if card}\\n\\t<div class=\\"card-detail\\">\\n\\t\\t<div class=\\"header\\">\\n\\t\\t\\t<a href=\\"/\\" class=\\"back\\">← Back</a>\\n\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t<button class=\\"delete-btn\\" on:click={() => (showDeleteConfirm = true)}>Delete</button>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t{#if showDeleteConfirm}\\n\\t\\t\\t<div class=\\"confirm-delete\\">\\n\\t\\t\\t\\t<p>Are you sure you want to delete this card?</p>\\n\\t\\t\\t\\t<div class=\\"confirm-actions\\">\\n\\t\\t\\t\\t\\t<button class=\\"cancel\\" on:click={() => (showDeleteConfirm = false)}>Cancel</button>\\n\\t\\t\\t\\t\\t<button class=\\"confirm\\" on:click={handleDelete}>Delete</button>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t</div>\\n\\t\\t{/if}\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Title</label>\\n\\t\\t\\t{#if isSuperUser && editingField === 'title'}\\n\\t\\t\\t\\t<div class=\\"edit-row\\">\\n\\t\\t\\t\\t\\t<input\\n\\t\\t\\t\\t\\t\\ttype=\\"text\\"\\n\\t\\t\\t\\t\\t\\tbind:value={editValue}\\n\\t\\t\\t\\t\\t\\ton:keydown={(e) => e.key === 'Enter' && saveEdit()}\\n\\t\\t\\t\\t\\t/>\\n\\t\\t\\t\\t\\t<div class=\\"edit-actions\\">\\n\\t\\t\\t\\t\\t\\t<button on:click={saveEdit}>Save</button>\\n\\t\\t\\t\\t\\t\\t<button on:click={cancelEdit}>Cancel</button>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{:else}\\n\\t\\t\\t\\t<div class=\\"value-row\\">\\n\\t\\t\\t\\t\\t<span class=\\"value\\">{card.title}</span>\\n\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t<button class=\\"edit-btn\\" on:click={() => startEdit('title', card.title)}>Edit</button>\\n\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Description</label>\\n\\t\\t\\t{#if isSuperUser && editingField === 'body'}\\n\\t\\t\\t\\t<div class=\\"edit-row\\">\\n\\t\\t\\t\\t\\t<textarea bind:value={editValue} rows=\\"4\\"></textarea>\\n\\t\\t\\t\\t\\t<div class=\\"edit-actions\\">\\n\\t\\t\\t\\t\\t\\t<button on:click={saveEdit}>Save</button>\\n\\t\\t\\t\\t\\t\\t<button on:click={cancelEdit}>Cancel</button>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{:else}\\n\\t\\t\\t\\t<div class=\\"value-row\\">\\n\\t\\t\\t\\t\\t<span class=\\"value\\">{card.body || 'No description'}</span>\\n\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t<button class=\\"edit-btn\\" on:click={() => startEdit('body', card.body)}>Edit</button>\\n\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Status</label>\\n\\t\\t\\t{#if isSuperUser && editingField === 'status'}\\n\\t\\t\\t\\t<div class=\\"edit-row\\">\\n\\t\\t\\t\\t\\t<input type=\\"text\\" bind:value={editValue} />\\n\\t\\t\\t\\t\\t<div class=\\"edit-actions\\">\\n\\t\\t\\t\\t\\t\\t<button on:click={saveEdit}>Save</button>\\n\\t\\t\\t\\t\\t\\t<button on:click={cancelEdit}>Cancel</button>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{:else}\\n\\t\\t\\t\\t<div class=\\"value-row\\">\\n\\t\\t\\t\\t\\t<span class=\\"value\\">{card.status || 'None'}</span>\\n\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t<button class=\\"edit-btn\\" on:click={() => startEdit('status', card.status)}>Edit</button>\\n\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Priority</label>\\n\\t\\t\\t{#if isSuperUser && editingField === 'priority'}\\n\\t\\t\\t\\t<div class=\\"edit-row\\">\\n\\t\\t\\t\\t\\t<select bind:value={editValue}>\\n\\t\\t\\t\\t\\t\\t<option value=\\"3\\">Low</option>\\n\\t\\t\\t\\t\\t\\t<option value=\\"4\\">Medium</option>\\n\\t\\t\\t\\t\\t\\t<option value=\\"6\\">High</option>\\n\\t\\t\\t\\t\\t\\t<option value=\\"8\\">Critical</option>\\n\\t\\t\\t\\t\\t</select>\\n\\t\\t\\t\\t\\t<div class=\\"edit-actions\\">\\n\\t\\t\\t\\t\\t\\t<button on:click={saveEdit}>Save</button>\\n\\t\\t\\t\\t\\t\\t<button on:click={cancelEdit}>Cancel</button>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{:else}\\n\\t\\t\\t\\t<div class=\\"value-row\\">\\n\\t\\t\\t\\t\\t<span class=\\"value\\">{getPriorityLabel(card.priority)}</span>\\n\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t<button class=\\"edit-btn\\" on:click={() => startEdit('priority', String(card.priority))}\\n\\t\\t\\t\\t\\t\\t\\t>Edit</button\\n\\t\\t\\t\\t\\t\\t>\\n\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Category</label>\\n\\t\\t\\t{#if isSuperUser && editingField === 'category'}\\n\\t\\t\\t\\t<div class=\\"edit-row\\">\\n\\t\\t\\t\\t\\t<input type=\\"text\\" bind:value={editValue} />\\n\\t\\t\\t\\t\\t<div class=\\"edit-actions\\">\\n\\t\\t\\t\\t\\t\\t<button on:click={saveEdit}>Save</button>\\n\\t\\t\\t\\t\\t\\t<button on:click={cancelEdit}>Cancel</button>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{:else}\\n\\t\\t\\t\\t<div class=\\"value-row\\">\\n\\t\\t\\t\\t\\t<span class=\\"value\\">{card.category || 'None'}</span>\\n\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t<button class=\\"edit-btn\\" on:click={() => startEdit('category', card.category)}\\n\\t\\t\\t\\t\\t\\t\\t>Edit</button\\n\\t\\t\\t\\t\\t\\t>\\n\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Assignee</label>\\n\\t\\t\\t{#if isSuperUser && editingField === 'assignee'}\\n\\t\\t\\t\\t<div class=\\"edit-row\\">\\n\\t\\t\\t\\t\\t<select bind:value={editValue}>\\n\\t\\t\\t\\t\\t\\t<option value=\\"\\">Unassigned</option>\\n\\t\\t\\t\\t\\t\\t{#each users as user}\\n\\t\\t\\t\\t\\t\\t\\t<option value={user.id}>{user.name || user.email}</option>\\n\\t\\t\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t\\t</select>\\n\\t\\t\\t\\t\\t<div class=\\"edit-actions\\">\\n\\t\\t\\t\\t\\t\\t<button on:click={saveEdit}>Save</button>\\n\\t\\t\\t\\t\\t\\t<button on:click={cancelEdit}>Cancel</button>\\n\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{:else}\\n\\t\\t\\t\\t<div class=\\"value-row\\">\\n\\t\\t\\t\\t\\t<span class=\\"value\\">{assigneeName}</span>\\n\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t<button class=\\"edit-btn\\" on:click={() => startEdit('assignee', card.assignee || '')}\\n\\t\\t\\t\\t\\t\\t\\t>Edit</button\\n\\t\\t\\t\\t\\t\\t>\\n\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"field\\">\\n\\t\\t\\t<label>Tags</label>\\n\\t\\t\\t<div class=\\"tags\\">\\n\\t\\t\\t\\t{#each card.tags || [] as tag}\\n\\t\\t\\t\\t\\t<span class=\\"tag\\">\\n\\t\\t\\t\\t\\t\\t{tag}\\n\\t\\t\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t\\t\\t<button class=\\"remove-tag\\" on:click={() => handleTagRemove(tag)}>×</button>\\n\\t\\t\\t\\t\\t\\t{/if}\\n\\t\\t\\t\\t\\t</span>\\n\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t\\t<input type=\\"text\\" placeholder=\\"Add tag...\\" on:keydown={handleTagKeydown} />\\n\\t\\t\\t\\t{/if}\\n\\t\\t\\t</div>\\n\\t\\t</div>\\n\\n\\t\\t<div class=\\"comments-section\\">\\n\\t\\t\\t<h3>Comments</h3>\\n\\t\\t\\t<div class=\\"comments\\">\\n\\t\\t\\t\\t{#if card.comments && card.comments.length > 0}\\n\\t\\t\\t\\t\\t{#each card.comments as comment}\\n\\t\\t\\t\\t\\t\\t<div class=\\"comment\\">\\n\\t\\t\\t\\t\\t\\t\\t<div class=\\"comment-header\\">\\n\\t\\t\\t\\t\\t\\t\\t\\t<span class=\\"comment-author\\">{comment.expand?.user?.name || 'Unknown'}</span>\\n\\t\\t\\t\\t\\t\\t\\t\\t<span class=\\"comment-date\\">{new Date(comment.created).toLocaleString()}</span>\\n\\t\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t\\t\\t<div class=\\"comment-body\\">{comment.value}</div>\\n\\t\\t\\t\\t\\t\\t</div>\\n\\t\\t\\t\\t\\t{/each}\\n\\t\\t\\t\\t{:else}\\n\\t\\t\\t\\t\\t<p class=\\"no-comments\\">No comments yet</p>\\n\\t\\t\\t\\t{/if}\\n\\t\\t\\t</div>\\n\\t\\t\\t{#if isSuperUser}\\n\\t\\t\\t\\t<div class=\\"add-comment\\">\\n\\t\\t\\t\\t\\t<textarea bind:value={newComment} placeholder=\\"Add a comment...\\" rows=\\"3\\"></textarea>\\n\\t\\t\\t\\t\\t<button on:click={handleAddComment} disabled={!newComment.trim()}>Add Comment</button>\\n\\t\\t\\t\\t</div>\\n\\t\\t\\t{/if}\\n\\t\\t</div>\\n\\t</div>\\n{:else}\\n\\t<div class=\\"error\\">Card not found</div>\\n{/if}\\n\\n<style>\\n\\t.loading,\\n\\t.error {\\n\\t\\tpadding: 2rem;\\n\\t\\ttext-align: center;\\n\\t}\\n\\t.error a {\\n\\t\\tdisplay: inline-block;\\n\\t\\tmargin-top: 1rem;\\n\\t\\tpadding: 0.5rem 1rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t}\\n\\t.card-detail {\\n\\t\\tmax-width: 800px;\\n\\t\\tmargin: 0 auto;\\n\\t}\\n\\t.page-title {\\n\\t\\tfont-size: 1.5rem;\\n\\t\\tfont-weight: 600;\\n\\t\\tmargin-bottom: 1.5rem;\\n\\t}\\n\\t.header {\\n\\t\\tdisplay: flex;\\n\\t\\tjustify-content: space-between;\\n\\t\\talign-items: center;\\n\\t\\tmargin-bottom: 2rem;\\n\\t}\\n\\t.back {\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.delete-btn {\\n\\t\\tpadding: 0.5rem 1rem;\\n\\t\\tborder: 1px solid #dc2626;\\n\\t\\tbackground: white;\\n\\t\\tcolor: #dc2626;\\n\\t\\tborder-radius: 4px;\\n\\t\\tcursor: pointer;\\n\\t}\\n\\t.delete-btn:hover {\\n\\t\\tbackground: #dc2626;\\n\\t\\tcolor: white;\\n\\t}\\n\\t.confirm-delete {\\n\\t\\tpadding: 1rem;\\n\\t\\tborder: 1px solid #dc2626;\\n\\t\\tborder-radius: 4px;\\n\\t\\tmargin-bottom: 1.5rem;\\n\\t\\tbackground: #fef2f2;\\n\\t}\\n\\t.confirm-actions {\\n\\t\\tdisplay: flex;\\n\\t\\tgap: 0.5rem;\\n\\t\\tmargin-top: 1rem;\\n\\t}\\n\\t.confirm-actions button {\\n\\t\\tpadding: 0.5rem 1rem;\\n\\t\\tborder-radius: 4px;\\n\\t\\tcursor: pointer;\\n\\t}\\n\\t.cancel {\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tbackground: white;\\n\\t}\\n\\t.confirm {\\n\\t\\tborder: 1px solid #dc2626;\\n\\t\\tbackground: #dc2626;\\n\\t\\tcolor: white;\\n\\t}\\n\\t.field {\\n\\t\\tmargin-bottom: 1.5rem;\\n\\t}\\n\\t.field label {\\n\\t\\tdisplay: block;\\n\\t\\tfont-weight: 600;\\n\\t\\tmargin-bottom: 0.5rem;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.field select,\\n\\t.field input[type='text'],\\n\\t.field textarea {\\n\\t\\twidth: 100%;\\n\\t\\tpadding: 0.5rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t\\tfont-family: inherit;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.field textarea {\\n\\t\\tresize: vertical;\\n\\t}\\n\\t.field-row {\\n\\t\\tdisplay: grid;\\n\\t\\tgrid-template-columns: 1fr 1fr;\\n\\t\\tgap: 1rem;\\n\\t}\\n\\t@media (max-width: 600px) {\\n\\t\\t.field-row {\\n\\t\\t\\tgrid-template-columns: 1fr;\\n\\t\\t}\\n\\t}\\n\\t.value-row {\\n\\t\\tdisplay: flex;\\n\\t\\tjustify-content: space-between;\\n\\t\\talign-items: center;\\n\\t\\tpadding: 0.5rem;\\n\\t\\tborder: 1px solid #e5e5e5;\\n\\t\\tborder-radius: 4px;\\n\\t\\tmin-height: 2.5rem;\\n\\t}\\n\\t.value {\\n\\t\\tflex: 1;\\n\\t}\\n\\t.edit-btn {\\n\\t\\tpadding: 0.25rem 0.75rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tbackground: white;\\n\\t\\tborder-radius: 4px;\\n\\t\\tcursor: pointer;\\n\\t\\tfont-size: 0.875rem;\\n\\t\\tflex-shrink: 0;\\n\\t}\\n\\t.edit-btn:hover {\\n\\t\\tbackground: #f5f5f5;\\n\\t}\\n\\t.edit-row {\\n\\t\\tdisplay: flex;\\n\\t\\tflex-direction: column;\\n\\t\\tgap: 0.5rem;\\n\\t}\\n\\t.edit-row input,\\n\\t.edit-row textarea,\\n\\t.edit-row select {\\n\\t\\tpadding: 0.5rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t\\tfont-family: inherit;\\n\\t}\\n\\t.edit-row textarea {\\n\\t\\tresize: vertical;\\n\\t}\\n\\t.edit-actions {\\n\\t\\tdisplay: flex;\\n\\t\\tgap: 0.5rem;\\n\\t}\\n\\t.edit-actions button {\\n\\t\\tpadding: 0.5rem 1rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tbackground: white;\\n\\t\\tborder-radius: 4px;\\n\\t\\tcursor: pointer;\\n\\t}\\n\\t.edit-actions button:first-child {\\n\\t\\tbackground: #000;\\n\\t\\tcolor: white;\\n\\t\\tborder-color: #000;\\n\\t}\\n\\t.tags {\\n\\t\\tdisplay: flex;\\n\\t\\tflex-wrap: wrap;\\n\\t\\tgap: 0.5rem;\\n\\t\\talign-items: center;\\n\\t}\\n\\t.tag {\\n\\t\\tdisplay: inline-flex;\\n\\t\\talign-items: center;\\n\\t\\tgap: 0.25rem;\\n\\t\\tpadding: 0.25rem 0.5rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t\\tfont-size: 0.875rem;\\n\\t\\tbackground: #f5f5f5;\\n\\t}\\n\\t.remove-tag {\\n\\t\\tbackground: none;\\n\\t\\tborder: none;\\n\\t\\tcursor: pointer;\\n\\t\\tfont-size: 1rem;\\n\\t\\tline-height: 1;\\n\\t\\tpadding: 0;\\n\\t\\tcolor: #666;\\n\\t}\\n\\t.remove-tag:hover {\\n\\t\\tcolor: #dc2626;\\n\\t}\\n\\t.tags input {\\n\\t\\tpadding: 0.25rem 0.5rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t\\tfont-size: 0.875rem;\\n\\t\\tmin-width: 100px;\\n\\t}\\n\\t.comments-section {\\n\\t\\tmargin-top: 2rem;\\n\\t\\tpadding-top: 2rem;\\n\\t\\tborder-top: 1px solid #e5e5e5;\\n\\t}\\n\\t.comments-section h3 {\\n\\t\\tmargin-bottom: 1rem;\\n\\t\\tfont-size: 1.125rem;\\n\\t}\\n\\t.comments {\\n\\t\\tmargin-bottom: 1.5rem;\\n\\t}\\n\\t.comment {\\n\\t\\tpadding: 1rem;\\n\\t\\tborder: 1px solid #e5e5e5;\\n\\t\\tborder-radius: 4px;\\n\\t\\tmargin-bottom: 0.75rem;\\n\\t}\\n\\t.comment-header {\\n\\t\\tdisplay: flex;\\n\\t\\tjustify-content: space-between;\\n\\t\\tmargin-bottom: 0.5rem;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.comment-author {\\n\\t\\tfont-weight: 600;\\n\\t}\\n\\t.comment-date {\\n\\t\\tcolor: #666;\\n\\t}\\n\\t.comment-body {\\n\\t\\tfont-size: 0.9375rem;\\n\\t}\\n\\t.no-comments {\\n\\t\\tcolor: #666;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.add-comment {\\n\\t\\tdisplay: flex;\\n\\t\\tflex-direction: column;\\n\\t\\tgap: 0.5rem;\\n\\t}\\n\\t.add-comment textarea {\\n\\t\\tpadding: 0.5rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tborder-radius: 4px;\\n\\t\\tfont-family: inherit;\\n\\t\\tresize: vertical;\\n\\t}\\n\\t.add-comment button {\\n\\t\\talign-self: flex-end;\\n\\t\\tpadding: 0.5rem 1rem;\\n\\t\\tborder: 1px solid #000;\\n\\t\\tbackground: #000;\\n\\t\\tcolor: white;\\n\\t\\tborder-radius: 4px;\\n\\t\\tcursor: pointer;\\n\\t}\\n\\t.add-comment button:disabled {\\n\\t\\topacity: 0.5;\\n\\t\\tcursor: not-allowed;\\n\\t}\\n\\t.form-actions {\\n\\t\\tdisplay: flex;\\n\\t\\tjustify-content: flex-end;\\n\\t\\tgap: 0.5rem;\\n\\t\\tpadding-top: 1rem;\\n\\t\\tborder-top: 1px solid #e5e5e5;\\n\\t}\\n\\t.btn {\\n\\t\\tpadding: 0.5rem 1rem;\\n\\t\\tborder: 1px solid #ccc;\\n\\t\\tbackground: white;\\n\\t\\tborder-radius: 4px;\\n\\t\\tcursor: pointer;\\n\\t\\tfont-size: 0.875rem;\\n\\t}\\n\\t.btn-primary {\\n\\t\\tbackground: #000;\\n\\t\\tcolor: white;\\n\\t\\tborder-color: #000;\\n\\t}\\n\\t.btn-primary:disabled {\\n\\t\\topacity: 0.5;\\n\\t\\tcursor: not-allowed;\\n\\t}\\n</style>\\n"],"names":[],"mappings":"AAshBC,oCAAQ,CACR,kCAAO,CACN,OAAO,CAAE,IAAI,CACb,UAAU,CAAE,MACb,CACA,oBAAM,CAAC,eAAE,CACR,OAAO,CAAE,YAAY,CACrB,UAAU,CAAE,IAAI,CAChB,OAAO,CAAE,MAAM,CAAC,IAAI,CACpB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAChB,CACA,wCAAa,CACZ,SAAS,CAAE,KAAK,CAChB,MAAM,CAAE,CAAC,CAAC,IACX,CACA,uCAAY,CACX,SAAS,CAAE,MAAM,CACjB,WAAW,CAAE,GAAG,CAChB,aAAa,CAAE,MAChB,CACA,mCAAQ,CACP,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,aAAa,CAC9B,WAAW,CAAE,MAAM,CACnB,aAAa,CAAE,IAChB,CACA,iCAAM,CACL,SAAS,CAAE,QACZ,CACA,uCAAY,CACX,OAAO,CAAE,MAAM,CAAC,IAAI,CACpB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,UAAU,CAAE,KAAK,CACjB,KAAK,CAAE,OAAO,CACd,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,OACT,CACA,uCAAW,MAAO,CACjB,UAAU,CAAE,OAAO,CACnB,KAAK,CAAE,KACR,CACA,2CAAgB,CACf,OAAO,CAAE,IAAI,CACb,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,aAAa,CAAE,GAAG,CAClB,aAAa,CAAE,MAAM,CACrB,UAAU,CAAE,OACb,CACA,4CAAiB,CAChB,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,MAAM,CACX,UAAU,CAAE,IACb,CACA,8BAAgB,CAAC,oBAAO,CACvB,OAAO,CAAE,MAAM,CAAC,IAAI,CACpB,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,OACT,CACA,mCAAQ,CACP,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,UAAU,CAAE,KACb,CACA,oCAAS,CACR,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,UAAU,CAAE,OAAO,CACnB,KAAK,CAAE,KACR,CACA,kCAAO,CACN,aAAa,CAAE,MAChB,CACA,oBAAM,CAAC,mBAAM,CACZ,OAAO,CAAE,KAAK,CACd,WAAW,CAAE,GAAG,CAChB,aAAa,CAAE,MAAM,CACrB,SAAS,CAAE,QACZ,CACA,oBAAM,CAAC,oBAAM,CACb,oBAAM,CAAC,KAAK,CAAC,IAAI,CAAC,MAAM,eAAC,CACzB,oBAAM,CAAC,sBAAS,CACf,KAAK,CAAE,IAAI,CACX,OAAO,CAAE,MAAM,CACf,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAAG,CAClB,WAAW,CAAE,OAAO,CACpB,SAAS,CAAE,QACZ,CACA,oBAAM,CAAC,sBAAS,CACf,MAAM,CAAE,QACT,CACA,sCAAW,CACV,OAAO,CAAE,IAAI,CACb,qBAAqB,CAAE,GAAG,CAAC,GAAG,CAC9B,GAAG,CAAE,IACN,CACA,MAAO,YAAY,KAAK,CAAE,CACzB,sCAAW,CACV,qBAAqB,CAAE,GACxB,CACD,CACA,sCAAW,CACV,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,aAAa,CAC9B,WAAW,CAAE,MAAM,CACnB,OAAO,CAAE,MAAM,CACf,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,aAAa,CAAE,GAAG,CAClB,UAAU,CAAE,MACb,CACA,kCAAO,CACN,IAAI,CAAE,CACP,CACA,qCAAU,CACT,OAAO,CAAE,OAAO,CAAC,OAAO,CACxB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,UAAU,CAAE,KAAK,CACjB,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,OAAO,CACf,SAAS,CAAE,QAAQ,CACnB,WAAW,CAAE,CACd,CACA,qCAAS,MAAO,CACf,UAAU,CAAE,OACb,CACA,qCAAU,CACT,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,GAAG,CAAE,MACN,CACA,uBAAS,CAAC,mBAAK,CACf,uBAAS,CAAC,sBAAQ,CAClB,uBAAS,CAAC,oBAAO,CAChB,OAAO,CAAE,MAAM,CACf,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAAG,CAClB,WAAW,CAAE,OACd,CACA,uBAAS,CAAC,sBAAS,CAClB,MAAM,CAAE,QACT,CACA,yCAAc,CACb,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,MACN,CACA,2BAAa,CAAC,oBAAO,CACpB,OAAO,CAAE,MAAM,CAAC,IAAI,CACpB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,UAAU,CAAE,KAAK,CACjB,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,OACT,CACA,2BAAa,CAAC,oBAAM,YAAa,CAChC,UAAU,CAAE,IAAI,CAChB,KAAK,CAAE,KAAK,CACZ,YAAY,CAAE,IACf,CACA,iCAAM,CACL,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,GAAG,CAAE,MAAM,CACX,WAAW,CAAE,MACd,CACA,gCAAK,CACJ,OAAO,CAAE,WAAW,CACpB,WAAW,CAAE,MAAM,CACnB,GAAG,CAAE,OAAO,CACZ,OAAO,CAAE,OAAO,CAAC,MAAM,CACvB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAAG,CAClB,SAAS,CAAE,QAAQ,CACnB,UAAU,CAAE,OACb,CACA,uCAAY,CACX,UAAU,CAAE,IAAI,CAChB,MAAM,CAAE,IAAI,CACZ,MAAM,CAAE,OAAO,CACf,SAAS,CAAE,IAAI,CACf,WAAW,CAAE,CAAC,CACd,OAAO,CAAE,CAAC,CACV,KAAK,CAAE,IACR,CACA,uCAAW,MAAO,CACjB,KAAK,CAAE,OACR,CACA,mBAAK,CAAC,mBAAM,CACX,OAAO,CAAE,OAAO,CAAC,MAAM,CACvB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAAG,CAClB,SAAS,CAAE,QAAQ,CACnB,SAAS,CAAE,KACZ,CACA,6CAAkB,CACjB,UAAU,CAAE,IAAI,CAChB,WAAW,CAAE,IAAI,CACjB,UAAU,CAAE,GAAG,CAAC,KAAK,CAAC,OACvB,CACA,+BAAiB,CAAC,gBAAG,CACpB,aAAa,CAAE,IAAI,CACnB,SAAS,CAAE,QACZ,CACA,qCAAU,CACT,aAAa,CAAE,MAChB,CACA,oCAAS,CACR,OAAO,CAAE,IAAI,CACb,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,OAAO,CACzB,aAAa,CAAE,GAAG,CAClB,aAAa,CAAE,OAChB,CACA,2CAAgB,CACf,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,aAAa,CAC9B,aAAa,CAAE,MAAM,CACrB,SAAS,CAAE,QACZ,CACA,2CAAgB,CACf,WAAW,CAAE,GACd,CACA,yCAAc,CACb,KAAK,CAAE,IACR,CACA,yCAAc,CACb,SAAS,CAAE,SACZ,CACA,wCAAa,CACZ,KAAK,CAAE,IAAI,CACX,SAAS,CAAE,QACZ,CACA,wCAAa,CACZ,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,GAAG,CAAE,MACN,CACA,0BAAY,CAAC,sBAAS,CACrB,OAAO,CAAE,MAAM,CACf,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,aAAa,CAAE,GAAG,CAClB,WAAW,CAAE,OAAO,CACpB,MAAM,CAAE,QACT,CACA,0BAAY,CAAC,oBAAO,CACnB,UAAU,CAAE,QAAQ,CACpB,OAAO,CAAE,MAAM,CAAC,IAAI,CACpB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,UAAU,CAAE,IAAI,CAChB,KAAK,CAAE,KAAK,CACZ,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,OACT,CACA,0BAAY,CAAC,oBAAM,SAAU,CAC5B,OAAO,CAAE,GAAG,CACZ,MAAM,CAAE,WACT,CACA,yCAAc,CACb,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,QAAQ,CACzB,GAAG,CAAE,MAAM,CACX,WAAW,CAAE,IAAI,CACjB,UAAU,CAAE,GAAG,CAAC,KAAK,CAAC,OACvB,CACA,gCAAK,CACJ,OAAO,CAAE,MAAM,CAAC,IAAI,CACpB,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,IAAI,CACtB,UAAU,CAAE,KAAK,CACjB,aAAa,CAAE,GAAG,CAClB,MAAM,CAAE,OAAO,CACf,SAAS,CAAE,QACZ,CACA,wCAAa,CACZ,UAAU,CAAE,IAAI,CAChB,KAAK,CAAE,KAAK,CACZ,YAAY,CAAE,IACf,CACA,wCAAY,SAAU,CACrB,OAAO,CAAE,GAAG,CACZ,MAAM,CAAE,WACT"}`
};
function getPriorityLabel(value) {
  if (value >= 8) return "Critical";
  if (value >= 6) return "High";
  if (value >= 4) return "Medium";
  return "Low";
}
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let isSuperUser;
  let card;
  let users;
  let projects;
  let assigneeName;
  let selectedProject;
  let $createCardState, $$unsubscribe_createCardState;
  let $deleteCardState, $$unsubscribe_deleteCardState;
  let $updateCardState, $$unsubscribe_updateCardState;
  let $projectsState, $$unsubscribe_projectsState;
  let $usersState, $$unsubscribe_usersState;
  let $cardShallowHistoryState, $$unsubscribe_cardShallowHistoryState;
  let $page, $$unsubscribe_page;
  $$unsubscribe_createCardState = subscribe(createCardState, (value) => $createCardState = value);
  $$unsubscribe_deleteCardState = subscribe(deleteCardState, (value) => $deleteCardState = value);
  $$unsubscribe_updateCardState = subscribe(updateCardState, (value) => $updateCardState = value);
  $$unsubscribe_projectsState = subscribe(projectsState, (value) => $projectsState = value);
  $$unsubscribe_usersState = subscribe(usersState, (value) => $usersState = value);
  $$unsubscribe_cardShallowHistoryState = subscribe(cardShallowHistoryState, (value) => $cardShallowHistoryState = value);
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let cardId = "";
  let editingField = null;
  let editValue = "";
  let newComment = "";
  let showDeleteConfirm = false;
  let newCard = {
    project: ""
  };
  $$result.css.add(css);
  cardId = $page.url.searchParams.get("cardId") || "";
  isSuperUser = pb.authStore.model?.isSuperuser || false;
  pb.authStore.isValid;
  card = $cardShallowHistoryState.data;
  users = $usersState.data || [];
  projects = $projectsState.data || [];
  assigneeName = card?.assignee ? users.find((u) => u.id === card.assignee)?.name || card.assignee : "Unassigned";
  selectedProject = projects.find((p) => p.id === newCard.project);
  (selectedProject?.expand?.workflow?.expand?.statuses || []).map((s) => ({ value: s.id, name: s.name }));
  (selectedProject?.expand?.workflow?.expand?.categories || []).map((c) => ({ value: c.id, name: c.name }));
  {
    if ($updateCardState.status === fetchStatus.success) {
      toast.success("Card updated");
      resetUpdateCardTitle();
      resetUpdateCardBody();
      resetUpdateCardAssignee();
      resetUpdateCardStatus();
      resetUpdateCardPriority();
      resetUpdateCardCategory();
      resetUpdateCardTags();
      getCardShallowHistory(cardId);
      editingField = null;
    }
  }
  {
    if ($updateCardState.status === fetchStatus.error) {
      toast.error($updateCardState.errorMessage || "Failed to update");
      resetUpdateCardTitle();
      resetUpdateCardBody();
      resetUpdateCardAssignee();
      resetUpdateCardStatus();
      resetUpdateCardPriority();
      resetUpdateCardCategory();
      resetUpdateCardTags();
    }
  }
  {
    if ($deleteCardState.status === fetchStatus.success) {
      toast.success("Card deleted");
      resetDeleteCard();
      goto();
    }
  }
  {
    if ($deleteCardState.status === fetchStatus.error) {
      toast.error($deleteCardState.errorMessage || "Failed to delete");
      resetDeleteCard();
      showDeleteConfirm = false;
    }
  }
  {
    if ($createCardState.status === fetchStatus.success) {
      toast.success("Card created");
      resetCreateCard();
      goto();
    }
  }
  {
    if ($createCardState.status === fetchStatus.error) {
      toast.error($createCardState.errorMessage || "Failed to create card");
      resetCreateCard();
    }
  }
  $$unsubscribe_createCardState();
  $$unsubscribe_deleteCardState();
  $$unsubscribe_updateCardState();
  $$unsubscribe_projectsState();
  $$unsubscribe_usersState();
  $$unsubscribe_cardShallowHistoryState();
  $$unsubscribe_page();
  return `${`${$cardShallowHistoryState.status === fetchStatus.loading ? `<div class="loading svelte-rzaow1" data-svelte-h="svelte-1c6veqj">Loading card...</div>` : `${$cardShallowHistoryState.status === fetchStatus.error ? `<div class="error svelte-rzaow1"><p>Error: ${escape($cardShallowHistoryState.errorMessage)}</p> <a href="/" class="svelte-rzaow1" data-svelte-h="svelte-1bs3ody">Go back</a></div>` : `${card ? `<div class="card-detail svelte-rzaow1"><div class="header svelte-rzaow1"><a href="/" class="back svelte-rzaow1" data-svelte-h="svelte-f4nm1a">← Back</a> ${isSuperUser ? `<button class="delete-btn svelte-rzaow1" data-svelte-h="svelte-gzar98">Delete</button>` : ``}</div> ${showDeleteConfirm ? `<div class="confirm-delete svelte-rzaow1"><p data-svelte-h="svelte-l23lkk">Are you sure you want to delete this card?</p> <div class="confirm-actions svelte-rzaow1"><button class="cancel svelte-rzaow1" data-svelte-h="svelte-e3itoe">Cancel</button> <button class="confirm svelte-rzaow1" data-svelte-h="svelte-vzahh5">Delete</button></div></div>` : ``} <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-1iqlicu">Title</label> ${isSuperUser && editingField === "title" ? `<div class="edit-row svelte-rzaow1"><input type="text" class="svelte-rzaow1"${add_attribute("value", editValue, 0)}> <div class="edit-actions svelte-rzaow1"><button class="svelte-rzaow1" data-svelte-h="svelte-1bidccg">Save</button> <button class="svelte-rzaow1" data-svelte-h="svelte-bz0nq0">Cancel</button></div></div>` : `<div class="value-row svelte-rzaow1"><span class="value svelte-rzaow1">${escape(card.title)}</span> ${isSuperUser ? `<button class="edit-btn svelte-rzaow1" data-svelte-h="svelte-1ngyz1f">Edit</button>` : ``}</div>`}</div> <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-yaz8sq">Description</label> ${isSuperUser && editingField === "body" ? `<div class="edit-row svelte-rzaow1"><textarea rows="4" class="svelte-rzaow1">${escape("")}</textarea> <div class="edit-actions svelte-rzaow1"><button class="svelte-rzaow1" data-svelte-h="svelte-1bidccg">Save</button> <button class="svelte-rzaow1" data-svelte-h="svelte-bz0nq0">Cancel</button></div></div>` : `<div class="value-row svelte-rzaow1"><span class="value svelte-rzaow1">${escape(card.body || "No description")}</span> ${isSuperUser ? `<button class="edit-btn svelte-rzaow1" data-svelte-h="svelte-9jxh2d">Edit</button>` : ``}</div>`}</div> <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-akrz1q">Status</label> ${isSuperUser && editingField === "status" ? `<div class="edit-row svelte-rzaow1"><input type="text" class="svelte-rzaow1"${add_attribute("value", editValue, 0)}> <div class="edit-actions svelte-rzaow1"><button class="svelte-rzaow1" data-svelte-h="svelte-1bidccg">Save</button> <button class="svelte-rzaow1" data-svelte-h="svelte-bz0nq0">Cancel</button></div></div>` : `<div class="value-row svelte-rzaow1"><span class="value svelte-rzaow1">${escape(card.status || "None")}</span> ${isSuperUser ? `<button class="edit-btn svelte-rzaow1" data-svelte-h="svelte-1t480p1">Edit</button>` : ``}</div>`}</div> <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-1u1rbwc">Priority</label> ${isSuperUser && editingField === "priority" ? `<div class="edit-row svelte-rzaow1"><select class="svelte-rzaow1"><option value="3" data-svelte-h="svelte-1jgip5l">Low</option><option value="4" data-svelte-h="svelte-15faupv">Medium</option><option value="6" data-svelte-h="svelte-1wxg0q2">High</option><option value="8" data-svelte-h="svelte-mv96i9">Critical</option></select> <div class="edit-actions svelte-rzaow1"><button class="svelte-rzaow1" data-svelte-h="svelte-1bidccg">Save</button> <button class="svelte-rzaow1" data-svelte-h="svelte-bz0nq0">Cancel</button></div></div>` : `<div class="value-row svelte-rzaow1"><span class="value svelte-rzaow1">${escape(getPriorityLabel(card.priority))}</span> ${isSuperUser ? `<button class="edit-btn svelte-rzaow1" data-svelte-h="svelte-18n5kag">Edit</button>` : ``}</div>`}</div> <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-17dydz4">Category</label> ${isSuperUser && editingField === "category" ? `<div class="edit-row svelte-rzaow1"><input type="text" class="svelte-rzaow1"${add_attribute("value", editValue, 0)}> <div class="edit-actions svelte-rzaow1"><button class="svelte-rzaow1" data-svelte-h="svelte-1bidccg">Save</button> <button class="svelte-rzaow1" data-svelte-h="svelte-bz0nq0">Cancel</button></div></div>` : `<div class="value-row svelte-rzaow1"><span class="value svelte-rzaow1">${escape(card.category || "None")}</span> ${isSuperUser ? `<button class="edit-btn svelte-rzaow1" data-svelte-h="svelte-bwh7ic">Edit</button>` : ``}</div>`}</div> <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-8nd4n1">Assignee</label> ${isSuperUser && editingField === "assignee" ? `<div class="edit-row svelte-rzaow1"><select class="svelte-rzaow1"><option value="" data-svelte-h="svelte-nkh85j">Unassigned</option>${each(users, (user) => {
    return `<option${add_attribute("value", user.id, 0)}>${escape(user.name || user.email)}</option>`;
  })}</select> <div class="edit-actions svelte-rzaow1"><button class="svelte-rzaow1" data-svelte-h="svelte-1bidccg">Save</button> <button class="svelte-rzaow1" data-svelte-h="svelte-bz0nq0">Cancel</button></div></div>` : `<div class="value-row svelte-rzaow1"><span class="value svelte-rzaow1">${escape(assigneeName)}</span> ${isSuperUser ? `<button class="edit-btn svelte-rzaow1" data-svelte-h="svelte-fplu6">Edit</button>` : ``}</div>`}</div> <div class="field svelte-rzaow1"><label class="svelte-rzaow1" data-svelte-h="svelte-umsh6f">Tags</label> <div class="tags svelte-rzaow1">${each(card.tags || [], (tag) => {
    return `<span class="tag svelte-rzaow1">${escape(tag)} ${isSuperUser ? `<button class="remove-tag svelte-rzaow1" data-svelte-h="svelte-1wf3nhc">×</button>` : ``} </span>`;
  })} ${isSuperUser ? `<input type="text" placeholder="Add tag..." class="svelte-rzaow1">` : ``}</div></div> <div class="comments-section svelte-rzaow1"><h3 class="svelte-rzaow1" data-svelte-h="svelte-kc6sae">Comments</h3> <div class="comments svelte-rzaow1">${card.comments && card.comments.length > 0 ? `${each(card.comments, (comment) => {
    return `<div class="comment svelte-rzaow1"><div class="comment-header svelte-rzaow1"><span class="comment-author svelte-rzaow1">${escape(comment.expand?.user?.name || "Unknown")}</span> <span class="comment-date svelte-rzaow1">${escape(new Date(comment.created).toLocaleString())}</span></div> <div class="comment-body svelte-rzaow1">${escape(comment.value)}</div> </div>`;
  })}` : `<p class="no-comments svelte-rzaow1" data-svelte-h="svelte-135u8jo">No comments yet</p>`}</div> ${isSuperUser ? `<div class="add-comment svelte-rzaow1"><textarea placeholder="Add a comment..." rows="3" class="svelte-rzaow1">${escape("")}</textarea> <button ${!newComment.trim() ? "disabled" : ""} class="svelte-rzaow1">Add Comment</button></div>` : ``}</div></div>` : `<div class="error svelte-rzaow1" data-svelte-h="svelte-pgsle2">Card not found</div>`}`}`}`}`;
});
export {
  Page as default
};
