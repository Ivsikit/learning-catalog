import type { ResourceDraft } from '../models/catalog-state';
import type { LearningResource } from '../models/learning-resource';

function readText(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
}

export function readResourceForm(
  form: HTMLFormElement,
): ResourceDraft | string {
  const data = new FormData(form);
  const category = readText(data, 'category');
  if (category !== 'language' && category !== 'tool') {
    return 'Виберіть допустиму категорію.';
  }
  return {
    title: readText(data, 'title'),
    category,
    durationMinutes: Number(readText(data, 'durationMinutes')),
    description: readText(data, 'description'),
  };
}

export function fillResourceForm(
  form: HTMLFormElement,
  resource: LearningResource,
): void {
  const values = {
    title: resource.title,
    category: resource.category,
    durationMinutes: String(resource.durationMinutes),
    description: resource.description ?? '',
  };
  for (const [name, value] of Object.entries(values)) {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLInputElement
      || field instanceof HTMLSelectElement
      || field instanceof HTMLTextAreaElement) {
      field.value = value;
    }
  }
}