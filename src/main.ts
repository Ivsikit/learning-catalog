import './style.css';
import { resources } from './data/resources';
import type { CatalogOptions } from './models/catalog-options';
import { filterResources } from './utils/filter-resources';
import { summarizeResources } from './utils/summarize-resources';
import { renderCatalog } from './render-catalog';
import {
  createInitialState, saveResource, removeResource, toggleResource,
} from './state/resource-operations';
import { readResourceForm, fillResourceForm } from './ui/resource-form';

const query = document.querySelector<HTMLInputElement>('#catalog-query');
const category = document.querySelector<HTMLSelectElement>(
  '#catalog-category',
);
const reset = document.querySelector<HTMLButtonElement>('#catalog-reset');
const results = document.querySelector<HTMLElement>('#catalog-results');
const selection = document.querySelector<HTMLElement>('#catalog-selection');
const form = document.querySelector<HTMLFormElement>('#resource-form');
const actions = document.querySelector<HTMLElement>('#resource-actions');
const mode = document.querySelector<HTMLElement>('#editor-mode');
const message = document.querySelector<HTMLElement>('#editor-message');
const cancel = document.querySelector<HTMLButtonElement>('#editor-cancel');

if (query === null || category === null || reset === null
  || results === null || selection === null || form === null
  || actions === null || mode === null || message === null
  || cancel === null) throw new Error('Перевірте елементи index.html');

const ui = { query, category, reset, results, selection,
  form, actions, mode, message, cancel };

let state = createInitialState(resources);

function renderFeedback(): void {
  ui.mode.textContent = state.editingId === undefined
    ? 'Новий ресурс' : `Редагування ресурсу ${state.editingId}`;
  ui.message.textContent = state.message;
}

function renderDetails(): void {
  const item = state.items.find(item => item.id === state.selectedId);
  ui.actions.hidden = item === undefined;
  ui.selection.textContent = item === undefined
    ? 'Виберіть ресурс для перегляду опису.'
        : `${item.title} (id ${item.id}). ${item.completed ? 'Завершено' : 'У роботі'}. `
      + (item.description ?? 'Опис не додано.');
}

function render(): void {
  const visible = filterResources(state.items, state.filters);
  renderCatalog(ui.results, visible, summarizeResources(visible), item => {
    state = { ...state, selectedId: item.id };
    renderDetails();
  });
  renderDetails();
  renderFeedback();
}

function updateFilters(): void {
  const filters: CatalogOptions = {
    ...state.filters, query: ui.query.value, category: undefined,
  };
  const value = ui.category.value;
  if (value === 'language' || value === 'tool') filters.category = value;
  state = { ...state, filters, selectedId: undefined };
  render();
}

ui.query.addEventListener('input', updateFilters);
ui.category.addEventListener('change', updateFilters);
ui.reset.addEventListener('click', () => {
  state = { ...state, filters: {}, selectedId: undefined };
  ui.query.value = '';
  ui.category.value = 'all';
  render();
  ui.query.focus();
});

ui.form.addEventListener('submit', event => {
  event.preventDefault();
  const draft = readResourceForm(ui.form);
  state = typeof draft === 'string'
    ? { ...state, message: draft } : saveResource(state, draft);
  if (state.message !== '') {
    renderFeedback();
    return;
  }
  ui.form.reset();
  render();
});

ui.cancel.addEventListener('click', () => {
  state = { ...state, editingId: undefined, message: '' };
  ui.form.reset();
  renderFeedback();
});

ui.actions.addEventListener('click', event => {
  const button = event.target;
  if (!(button instanceof HTMLButtonElement)) return;
  const item = state.items.find(item => item.id === state.selectedId);
  if (item === undefined) return;
  const action = button.dataset.action;

  if (action === 'edit') {
    state = { ...state, editingId: item.id, message: '' };
    fillResourceForm(ui.form, item);
    renderFeedback();
    ui.form.querySelector<HTMLInputElement>('[name="title"]')?.focus();
    return;
  }
  if (action === 'delete') {
    const wasEditing = state.editingId === item.id;
    state = removeResource(state, item.id);
    if (wasEditing) ui.form.reset();
  } else if (action === 'toggle') {
    state = toggleResource(state, item.id);
  }
  render();
});

render();