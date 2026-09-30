import { hashCode } from '$lib/utils';
import { get } from 'svelte/store';
import {
  cardRichHistoryState,
  cardShallowHistoryState,
  createCommentState,
  createCardState,
  deleteCardState,
  fetchStatus,
  updateCardState,
  cardsSimpleRecordState,
  cardCategoryState
} from '../app/stores';
import { logger } from '../logger';
import { pb, currentUser } from '../pocketbase';
import type { CreateCard } from '$lib/types';

export const getCardsSimpleList = async (options = {}): Promise<void> => {
  try {
    logger.info('getCardsSimpleList hook', 'Hook called');
    cardsSimpleRecordState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const fetchCardsResult = await pb.collection('cards_simple').getFullList(options);
    cardsSimpleRecordState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: fetchCardsResult
    }));
    logger.debug('getCardsSimpleList hook', 'Cards fetched');
  } catch (e: any) {
    logger.error('getCardsSimpleList hook', e.message);
    cardsSimpleRecordState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetGetCardsSimpleList = () => {
  logger.info('resetGetCardsSimpleList hook', 'Hook called');
  cardsSimpleRecordState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

const getFirstOrNull = async (collection: string, filter: string, options: Record<string, any> = {}) => {
  try {
    return await pb.collection(collection).getFirstListItem(filter, options);
  } catch (e: any) {
    if (e.status === 404) return null;
    throw e;
  }
};

export const getCardShallowHistory = async (cardId: string) => {
  try {
    logger.info('getCardShallowHistory hook', 'Hook called');
    cardShallowHistoryState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const [card, title, body, assignee, category, priority, status, meta, comment] = await Promise.all([
      pb.collection('card').getOne(cardId),
      getFirstOrNull('title_tracked', `card = "${cardId}"`, { sort: '-created' }),
      getFirstOrNull('body_tracked', `card = "${cardId}"`, { sort: '-created' }),
      getFirstOrNull('assignee_tracked', `card = "${cardId}"`, { sort: '-created' }),
      getFirstOrNull('category_tracked', `card = "${cardId}"`, { sort: '-created', expand: 'value' }),
      getFirstOrNull('priority_tracked', `card = "${cardId}"`, { sort: '-created' }),
      getFirstOrNull('status_tracked', `card = "${cardId}"`, { sort: '-created', expand: 'value' }),
      pb.collection('meta_tracked').getFullList({ sort: '-created', filter: `card = "${cardId}"` }),
      pb
        .collection('comment_tracked')
        .getFullList({ sort: '-created', filter: `card = "${cardId}"`, expand: 'user' })
    ]);

    const tagsObj = {};
    meta.forEach((row) => {
      if (row.type === 'label') return;
      if (row.action === 'add') tagsObj[row.value] = true;
      if (row.action === 'remove') delete tagsObj[row.value];
    });

    // No duplicate comments lol someone tell stack overflow mods about this tech
    const commentsObj = {};
    comment.forEach((row) => {
      const hash = hashCode(row.value);
      if (row.action === 'add') commentsObj[hash] = row;
      if (row.action === 'remove') delete commentsObj[hash];
    });

    cardShallowHistoryState.update((state) => ({
      errorMessage: undefined,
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
    logger.debug('getCardShallowHistory hook', 'Card fetched');
  } catch (e: any) {
    logger.error('getCardShallowHistory hook', e.message);
    cardShallowHistoryState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetGetCardShallowHistory = () => {
  logger.info('resetGetCardShallowHistory hook', 'Hook called');
  cardShallowHistoryState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const createCard = async (details: CreateCard) => {
  try {
    logger.info('createCard hook', 'Hook called');
    createCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const putCardResult = await pb
      .collection('card')
      .create({ project: details.project, user: get(currentUser).record?.id });

    await Promise.all([
      pb.collection('title_tracked').create({
        card: putCardResult.id,
        value: details.title,
        user: get(currentUser).record?.id
      }),
      pb.collection('assignee_tracked').create({
        card: putCardResult.id,
        assignee: details.assignee,
        user: get(currentUser).record?.id
      }),
      pb.collection('body_tracked').create({
        card: putCardResult.id,
        value: details.body,
        user: get(currentUser).record?.id
      }),
      pb.collection('status_tracked').create({
        card: putCardResult.id,
        value: details.status,
        user: get(currentUser).record?.id
      }),
      pb.collection('priority_tracked').create({
        card: putCardResult.id,
        value: details.priority,
        user: get(currentUser).record?.id
      }),
      pb.collection('category_tracked').create({
        card: putCardResult.id,
        value: details.category,
        user: get(currentUser).record?.id
      }),
      ...details.tags.map((tagRaw) => {
        const tag = typeof tagRaw === 'object' ? tagRaw.name : tagRaw;
        return pb.collection('meta_tracked').create({
          card: putCardResult.id,
          action: 'add',
          user: get(currentUser).record?.id,
          type: 'tag',
          value: tag
        });
      })
    ]);

    createCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: putCardResult
    }));
    logger.debug('createCard hook', 'Card created');
  } catch (e: any) {
    logger.error('createCard hook', e.message);
    createCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetCreateCard = () => {
  logger.info('resetCreateCard hook', 'Hook called');
  createCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const deleteCard = async (id: string) => {
  try {
    logger.info('deleteCard hook', 'Hook called');
    deleteCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const cardDeleteResult = await pb.collection('card').delete(id);
    deleteCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: cardDeleteResult
    }));
    logger.debug('deleteCard hook', 'Tenants fetched');
  } catch (e: any) {
    logger.error('deleteCard hook', e.message);
    deleteCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetDeleteCard = () => {
  logger.info('resetDeleteCard hook', 'Hook called');
  deleteCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const cardCreateComment = async (cardId: string, comment: string, action = 'add') => {
  try {
    logger.info('cardComment hook', 'Hook called');
    createCommentState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const commentCreateResult = await pb.collection('comment_tracked').create({
      card: cardId,
      value: comment,
      user: get(currentUser).record?.id,
      action
    });
    createCommentState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: commentCreateResult.items
    }));
    logger.debug('cardComment hook', 'Tenants fetched');
  } catch (e: any) {
    logger.error('cardComment hook', e.message);
    createCommentState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetCardComment = () => {
  logger.info('resetCardComment hook', 'Hook called');
  createCommentState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};


export const updateCardTitle = async (cardId: string, value: string) => {
  try {
    logger.info('updateCardTitle hook', 'Hook called');
    updateCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('title_tracked').create({
      card: cardId,
      value,
      user: get(currentUser).record?.id
    });
    updateCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardTitle hook', 'Title updated');
  } catch (e: any) {
    logger.error('updateCardTitle hook', e.message);
    updateCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardTitle = () => {
  logger.info('resetUpdateCardTitle hook', 'Hook called');
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const updateCardAssignee = async (cardId: string, assigneeId: string) => {
  try {
    logger.info('updateCardAssignee hook', 'Hook called');
    updateCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('assignee_tracked').create({
      card: cardId,
      assignee: assigneeId,
      user: get(currentUser).record?.id
    });
    updateCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardAssignee hook', 'Assignee updated');
  } catch (e: any) {
    logger.error('updateCardAssignee hook', e.message);
    updateCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardAssignee = () => {
  logger.info('resetUpdateCardAssignee hook', 'Hook called');
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const updateCardBody = async (cardId: string, value: string) => {
  try {
    logger.info('updateCardBody hook', 'Hook called');
    updateCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('body_tracked').create({
      card: cardId,
      value,
      user: get(currentUser).record?.id
    });
    updateCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardBody hook', 'Body updated');
  } catch (e: any) {
    logger.error('updateCardBody hook', e.message);
    updateCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardBody = () => {
  logger.info('resetUpdateCardBody hook', 'Hook called');
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const updateCardStatus = async (cardId: string, statusId: string) => {
  try {
    logger.info('updateCardStatus hook', 'Hook called');
    updateCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('status_tracked').create({
      card: cardId,
      value: statusId,
      user: get(currentUser).record?.id
    });
    updateCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardStatus hook', 'Status updated');
  } catch (e: any) {
    logger.error('updateCardStatus hook', e.message);
    updateCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardStatus = () => {
  logger.info('resetUpdateCardStatus hook', 'Hook called');
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const updateCardPriority = async (cardId: string, priority: string) => {
  try {
    logger.info('updateCardPriority hook', 'Hook called');
    updateCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('priority_tracked').create({
      card: cardId,
      value: priority,
      user: get(currentUser).record?.id
    });
    updateCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardPriority hook', 'Priority updated');
  } catch (e: any) {
    logger.error('updateCardPriority hook', e.message);
    updateCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardPriority = () => {
  logger.info('resetUpdateCardPriority hook', 'Hook called');
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const updateCardCategory = async (cardId: string, categoryId: string) => {
  try {
    logger.info('updateCardCategory hook', 'Hook called');
    cardCategoryState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('category_tracked').create({
      card: cardId,
      value: categoryId,
      user: get(currentUser).record?.id
    });
    cardCategoryState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardCategory hook', 'Category updated');
  } catch (e: any) {
    logger.error('updateCardCategory hook', e.message);
    cardCategoryState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardCategory = () => {
  logger.info('resetUpdateCardCategory hook', 'Hook called');
  cardCategoryState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};

export const updateCardTags = async (cardId: string, action: string, type: string, value: string) => {
  try {
    logger.info('updateCardTags hook', 'Hook called');
    updateCardState.update((state) => ({
      status: fetchStatus.loading,
      errorMessage: undefined,
      data: undefined
    }));
    const result = await pb.collection('meta_tracked').create({
      card: cardId,
      action,
      type,
      value,
      user: get(currentUser).record?.id
    });
    updateCardState.update((state) => ({
      errorMessage: undefined,
      status: fetchStatus.success,
      data: result
    }));
    logger.debug('updateCardTags hook', 'Tags updated');
  } catch (e: any) {
    logger.error('updateCardTags hook', e.message);
    updateCardState.update((state) => ({
      status: fetchStatus.error,
      data: undefined,
      errorMessage: e.message
    }));
  }
};

export const resetUpdateCardTags = () => {
  logger.info('resetUpdateCardTags hook', 'Hook called');
  updateCardState.update((state) => ({
    status: fetchStatus.idle,
    errorMessage: undefined,
    data: undefined
  }));
};
