import type {
  LearningResource,
  ResourceCategory,
} from './models/learning-resource';
import type { ResourceSummary } from './utils/summarize-resources';

function categoryLabel(category: ResourceCategory): string {
  switch (category) {
    case 'language':
      return 'Мова програмування';
    case 'tool':
      return 'Інструмент розробки';
  }
}

export function renderCatalog(
  container: HTMLElement,
  resources: readonly LearningResource[],
  summary: ResourceSummary,
): void {
  const heading = document.createElement('h1');
  heading.textContent = 'Каталог навчальних ресурсів';

  const totals = document.createElement('p');
  totals.className = 'summary';
  totals.textContent = `Ресурсів: ${summary.count}. `
    + `Загалом: ${summary.totalMinutes} хв. `
    + `Залишилося: ${summary.remainingMinutes} хв.`;

  const list = document.createElement('ul');
  for (const resource of resources) {
    const item = document.createElement('li');
    const status = resource.completed ? 'Завершено' : 'У роботі';
    item.textContent = `${resource.title}. `
      + `${categoryLabel(resource.category)}. `
      + `${resource.durationMinutes} хв. ${status}.`;
    list.append(item);
  }

  const emptyMessage = document.createElement('p');
  emptyMessage.textContent = 'Каталог поки порожній.';
  container.replaceChildren(
    heading,
    totals,
    resources.length > 0 ? list : emptyMessage,
  );
}