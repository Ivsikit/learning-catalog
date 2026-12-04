import './style.css';
import { resources } from './data/resources';
import type { LearningResource } from './models/learning-resource';
import type { CatalogOptions } from './models/catalog-options';
import { filterResources } from './utils/filter-resources';
import { summarizeResources } from './utils/summarize-resources';
import { renderCatalog } from './render-catalog';

const query = document.querySelector<HTMLInputElement>('#catalog-query');
const category = document.querySelector<HTMLSelectElement>(
  '#catalog-category',
);
const reset = document.querySelector<HTMLButtonElement>('#catalog-reset');
const results = document.querySelector<HTMLElement>('#catalog-results');
const selection = document.querySelector<HTMLElement>('#catalog-selection');

if (query === null || category === null || reset === null
  || results === null || selection === null) {
  throw new Error('Елементи каталогу відсутні в index.html');
}

const ui = { query, category, reset, results, selection };

function showDescription(resource: LearningResource): void {
  const description = resource.description ?? 'Опис не додано.';
  ui.selection.textContent = `${resource.title}: ${description}`;
}

function updateCatalog(): void {
  const options: CatalogOptions = { query: ui.query.value };
  const categoryValue = ui.category.value;
  if (categoryValue === 'language' || categoryValue === 'tool') {
    options.category = categoryValue;
  }
  const visible = filterResources(resources, options);
  const summary = summarizeResources(visible);
  renderCatalog(ui.results, visible, summary, showDescription);
  ui.selection.textContent = 'Виберіть ресурс для перегляду опису.';
}

ui.query.addEventListener('input', updateCatalog);
ui.category.addEventListener('change', updateCatalog);
ui.reset.addEventListener('click', () => {
  ui.query.value = '';
  ui.category.value = 'all';
  updateCatalog();
  ui.query.focus();
});

updateCatalog();