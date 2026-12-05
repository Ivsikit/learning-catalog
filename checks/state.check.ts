import type { CatalogState, ResourceDraft } from '../src/models/catalog-state.ts';
import type { LearningResource } from '../src/models/learning-resource.ts';
import {
  createInitialState, saveResource, removeResource, toggleResource,
} from '../src/state/resource-operations.ts';
import { summarizeResources } from '../src/utils/summarize-resources.ts';

function expectEqual(actual: unknown, expected: unknown, name: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${name}: очікували ${e}, отримали ${a}`);
}

const base: LearningResource[] = [
  { id: 1, title: 'Основи JavaScript', category: 'language', durationMinutes: 30, completed: true },
  { id: 2, title: 'Типізація TypeScript', category: 'language', durationMinutes: 45, completed: false },
  { id: 3, title: 'Робота з Git', category: 'tool', durationMinutes: 60, completed: false },
];
const baseSnapshot = JSON.stringify(base);

const sum = (state: CatalogState): number[] => {
  const s = summarizeResources(state.items);
  return [s.count, s.totalMinutes, s.remainingMinutes];
};
const draft: ResourceDraft = {
  title: 'Практика DOM', category: 'tool', durationMinutes: 20,
};

// Таблиця 3.2
const s0 = createInitialState(base);
expectEqual(sum(s0), [3, 135, 105], 'початковий каталог');
expectEqual(s0.nextId, 4, 'початковий nextId');

const s1 = saveResource(s0, draft);
expectEqual(sum(s1), [4, 155, 125], 'додати ресурс');
expectEqual(s1.nextId, 5, 'nextId після додавання');
expectEqual(sum(s0), [3, 135, 105], 'попередній стан не змінено');

const s2 = toggleResource(s1, 4);
expectEqual(sum(s2), [4, 155, 105], 'завершити новий ресурс');

const s3 = saveResource({ ...s2, editingId: 4 }, { ...draft, durationMinutes: 25 });
expectEqual(sum(s3), [4, 160, 105], 'редагувати тривалість');
expectEqual(s3.items[3]?.completed, true, 'завершеність збережено');
expectEqual(s3.items[3]?.id, 4, 'id збережено');
expectEqual(s3.editingId, undefined, 'редагування завершено');

const s4 = toggleResource(s3, 4);
expectEqual(sum(s4), [4, 160, 130], 'повернути в роботу');

const s5 = removeResource(s4, 4);
expectEqual(sum(s5), [3, 135, 105], 'видалити ресурс');
expectEqual(s5.nextId, 5, 'nextId не зменшується');
expectEqual(saveResource(s5, draft).items.at(-1)?.id, 5, 'унікальний id після видалення');

// Помилкове введення не змінює колекцію й nextId
const invalid: Array<[string, ResourceDraft]> = [
  ['порожня назва', { ...draft, title: '' }],
  ['пробільна назва', { ...draft, title: '   ' }],
  ['порожня тривалість', { ...draft, durationMinutes: Number('') }],
  ['нуль', { ...draft, durationMinutes: 0 }],
  ['від’ємне число', { ...draft, durationMinutes: -5 }],
  ['дріб', { ...draft, durationMinutes: 2.5 }],
  ['NaN', { ...draft, durationMinutes: NaN }],
  ['категорія', { ...draft, category: 'video' as unknown as ResourceDraft['category'] }],
];
for (const [name, bad] of invalid) {
  const result = saveResource(s0, bad);
  expectEqual(result.items, s0.items, `${name}: колекція`);
  expectEqual(result.nextId, s0.nextId, `${name}: nextId`);
  if (result.message === '') throw new Error(`${name}: немає повідомлення`);
}

// Крайові випадки
const missing = saveResource({ ...s0, editingId: 99 }, draft);
expectEqual(missing.items, s0.items, 'відсутній редагований запис');
expectEqual(missing.message, 'Редагований ресурс уже відсутній.', 'повідомлення про відсутній запис');
expectEqual(removeResource(s0, 99) === s0, true, 'невідомий id: видалення');
expectEqual(toggleResource(s0, 99) === s0, true, 'невідомий id: перемикання');

const descOnly = saveResource(
  { ...s0, editingId: 2 },
  { title: 'Типізація TypeScript', category: 'language', durationMinutes: 45, description: 'Новий опис' },
);
expectEqual(sum(descOnly), [3, 135, 105], 'зміна лише опису');
expectEqual(descOnly.items[1]?.description, 'Новий опис', 'опис збережено');

const removedEditing = removeResource({ ...s1, selectedId: 4, editingId: 4 }, 4);
expectEqual(removedEditing.selectedId, undefined, 'видалення очищає вибір');
expectEqual(removedEditing.editingId, undefined, 'видалення очищає редагування');

const removedOther = removeResource({ ...s1, editingId: 2 }, 4);
expectEqual(removedOther.editingId, 2, 'видалення іншого запису зберігає редагування');

const empty = createInitialState([]);
expectEqual(empty.nextId, 1, 'порожній вхід: nextId');
expectEqual(sum(empty), [0, 0, 0], 'порожній вхід: підсумок');

expectEqual(JSON.stringify(base), baseSnapshot, 'вихідні дані не змінено');

console.log('Усі перевірки пройдено');