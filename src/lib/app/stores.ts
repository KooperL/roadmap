import type { CardsSimpleRecord, UserRecord } from '$lib/types';
import { writable } from 'svelte/store';

export interface Metadata {
  title?: string;
  description?: string;
  headline?: string;
}

export interface Toast {
  text?: string;
  icon?: string;
}

export const fetchStatus = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  error: 'error'
} as const;

export interface WritableState<T> {
  status: keyof typeof fetchStatus;
  data?: T;
  errorMessage?: string;
}

// ========================================================================

export const metadata = writable<Metadata>({});
export const toast = writable<Toast>({});

export const cardsSimpleRecordState = writable<WritableState<CardsSimpleRecord[]>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const projectsState = writable<WritableState<any[]>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const cardsState = writable<WritableState<any[]>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const cardState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const usersState = writable<WritableState<any[]>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const createProjectState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const createCommentState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const cardShallowHistoryState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const cardRichHistoryState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const updateCardState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const createCardState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const deleteCardState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const cardCategoryState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const workflowState = writable<WritableState<any>>({
  status: fetchStatus.idle,
  data: undefined,
  errorMessage: undefined
});

export const primaryProject = writable<string>('');
