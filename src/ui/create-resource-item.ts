import type {
  LearningResource,
  ResourceCategory,
} from '../models/learning-resource';

function categoryLabel(category: ResourceCategory): string {
  switch (category) {
    case 'language':
      return 'Мова програмування';
    case 'tool':
      return 'Інструмент розробки';
  }
}

export function createResourceItem(
  resource: LearningResource,
  onSelect: (item: LearningResource) => void,
): HTMLLIElement {
  const item = document.createElement('li');
  const title = document.createElement('h2');
  title.textContent = resource.title;

  const details = document.createElement('p');
  const status = resource.completed ? 'Завершено' : 'У роботі';
  details.textContent = `${categoryLabel(resource.category)}. `
    + `${resource.durationMinutes} хв. ${status}.`;

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `Докладніше: ${resource.title}`;
  button.addEventListener('click', () => onSelect(resource));

  item.append(title, details, button);
  return item;
}