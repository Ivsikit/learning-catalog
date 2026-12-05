import type { LearningResource } from '../models/learning-resource';
import type { CatalogState, ResourceDraft } from '../models/catalog-state';
import { validateResource } from '../utils/validate-resource.ts';

export function createInitialState(
  items: readonly LearningResource[],
): CatalogState {
  return {
    items: items.map(item => ({ ...item })),
    filters: {},
    nextId: Math.max(0, ...items.map(item => item.id)) + 1,
    message: '',
  };
}

export function saveResource(
  state: CatalogState,
  draft: ResourceDraft,
): CatalogState {
  const message = validateResource(draft);
  if (message !== '') return { ...state, message };

  const current = state.items.find(item => item.id === state.editingId);
  if (state.editingId !== undefined && current === undefined) {
    return { ...state, message: 'Редагований ресурс уже відсутній.' };
  }

  const resource: LearningResource = {
    ...draft,
    id: current?.id ?? state.nextId,
    title: draft.title.trim(),
    description: draft.description?.trim() || undefined,
    completed: current?.completed ?? false,
  };
  const items = current === undefined
    ? [...state.items, resource]
    : state.items.map(item => item.id === current.id ? resource : item);

  return {
    ...state, items,
    nextId: current === undefined ? state.nextId + 1 : state.nextId,
    editingId: undefined, selectedId: undefined, message: '',
  };
}

export function removeResource(
  state: CatalogState,
  id: number,
): CatalogState {
  if (!state.items.some(item => item.id === id)) return state;
  return {
    ...state,
    items: state.items.filter(item => item.id !== id),
    selectedId: state.selectedId === id ? undefined : state.selectedId,
    editingId: state.editingId === id ? undefined : state.editingId,
    message: '',
  };
}

export function toggleResource(
  state: CatalogState,
  id: number,
): CatalogState {
  if (!state.items.some(item => item.id === id)) return state;
  return {
    ...state,
    items: state.items.map(item => item.id === id
      ? { ...item, completed: !item.completed }
      : item),
    message: '',
  };
}