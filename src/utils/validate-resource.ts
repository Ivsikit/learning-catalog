import type { ResourceDraft } from '../models/catalog-state';

export function validateResource(draft: ResourceDraft): string {
  if (draft.title.trim() === '') return 'Введіть назву ресурсу.';
  if (!Number.isSafeInteger(draft.durationMinutes)
    || draft.durationMinutes <= 0) {
    return 'Тривалість має бути додатним цілим числом хвилин.';
  }
  if (draft.category !== 'language' && draft.category !== 'tool') {
    return 'Виберіть допустиму категорію.';
  }
  return '';
}