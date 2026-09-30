import { w as writable } from "./index.js";
var ToastType = /* @__PURE__ */ ((ToastType2) => {
  ToastType2["Info"] = "info";
  ToastType2["Success"] = "success";
  ToastType2["Warning"] = "warning";
  ToastType2["Error"] = "error";
  return ToastType2;
})(ToastType || {});
const DEFAULT_DURATIONS = {
  [
    "info"
    /* Info */
  ]: 5e3,
  [
    "success"
    /* Success */
  ]: 3e3,
  [
    "warning"
    /* Warning */
  ]: 4e3,
  [
    "error"
    /* Error */
  ]: 6e3
};
function createToastStore() {
  const { subscribe, update } = writable([]);
  return {
    subscribe,
    add: (message) => {
      const id = crypto.randomUUID();
      const duration = message.duration ?? DEFAULT_DURATIONS[message.type];
      update((messages) => {
        const newMessages = [...messages, { ...message, id }];
        return newMessages.sort((a, b) => b.priority - a.priority);
      });
      setTimeout(() => {
        update((messages) => messages.filter((m) => m.id !== id));
      }, duration);
    },
    dismiss: (id) => {
      update((messages) => messages.filter((m) => m.id !== id));
    },
    clear: () => {
      update(() => []);
    }
  };
}
const toastStore = createToastStore();
const toast = {
  info: (message, priority = 1) => {
    toastStore.add({ type: "info", message, priority });
  },
  success: (message, priority = 2) => {
    toastStore.add({ type: "success", message, priority });
  },
  warning: (message, priority = 3) => {
    toastStore.add({ type: "warning", message, priority });
  },
  error: (message, priority = 10) => {
    toastStore.add({ type: "error", message, priority });
  }
};
export {
  ToastType as T,
  toast as a,
  toastStore as t
};
