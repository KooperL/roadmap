import { w as writable } from "./index.js";
const fetchStatus = {
  idle: "idle",
  loading: "loading",
  success: "success",
  error: "error"
};
const metadata = writable({});
const cardsSimpleRecordState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const projectsState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const usersState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const cardShallowHistoryState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const updateCardState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const createCardState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const deleteCardState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const cardCategoryState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
const workflowState = writable({
  status: fetchStatus.idle,
  data: void 0,
  errorMessage: void 0
});
export {
  cardCategoryState as a,
  cardShallowHistoryState as b,
  cardsSimpleRecordState as c,
  deleteCardState as d,
  createCardState as e,
  fetchStatus as f,
  usersState as g,
  metadata as m,
  projectsState as p,
  updateCardState as u,
  workflowState as w
};
