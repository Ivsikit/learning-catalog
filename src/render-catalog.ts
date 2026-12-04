import type { LearningResource } from './models/learning-resource';
import type { ResourceSummary } from './utils/summarize-resources';
import { createResourceItem } from './ui/create-resource-item';

export function renderCatalog(
  container: HTMLElement,
  resources: readonly LearningResource[],
  summary: ResourceSummary,
  onSelect: (item: LearningResource) => void,
): void {
  const totals = document.createElement('p');
  totals.className = 'summary';
  totals.textContent = `Ресурсів: ${summary.count}. `
    + `Загалом: ${summary.totalMinutes} хв. `
    + `Залишилося: ${summary.remainingMinutes} хв.`;

  const list = document.createElement('ul');
  for (const resource of resources) {
    list.append(createResourceItem(resource, onSelect));
  }

  const emptyMessage = document.createElement('p');
  emptyMessage.textContent = 'За заданими умовами ресурсів немає.';

  container.replaceChildren(
    totals,
    resources.length > 0 ? list : emptyMessage,
  );
}