import type { LearningResource } from '../src/models/learning-resource.ts';
import type { CatalogOptions } from '../src/models/catalog-options.ts';
import { filterResources } from '../src/utils/filter-resources.ts';
import { summarizeResources } from '../src/utils/summarize-resources.ts';

function expectEqual(actual: unknown, expected: unknown, name: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${name}: очікували ${e}, отримали ${a}`);
}

const items: LearningResource[] = [
  { id: 1, title: 'Основи JavaScript', category: 'language', durationMinutes: 30, completed: true },
  { id: 2, title: 'Типізація TypeScript', category: 'language', durationMinutes: 45, completed: false },
  { id: 3, title: 'Робота з Git', category: 'tool', durationMinutes: 60, completed: false },
];
const before = JSON.stringify(items);

const count = (options?: CatalogOptions): number =>
  filterResources(items, options).length;

expectEqual(count(), 3, 'без умов');
expectEqual(count({ query: ' TYPESCRIPT ' }), 1, 'запит TYPESCRIPT');
expectEqual(count({ category: 'language' }), 2, 'категорія language');
expectEqual(count({ category: 'tool' }), 1, 'категорія tool');
expectEqual(count({ query: 'TypeScript', category: 'tool' }), 0, 'tool + TypeScript');
expectEqual(count({ query: 'невідома назва' }), 0, 'невідома назва');
expectEqual(count({ query: 'Git' }), 1, 'запит Git');

const language = summarizeResources(filterResources(items, { category: 'language' }));
expectEqual(language.totalMinutes, 75, 'language: загалом');
expectEqual(language.remainingMinutes, 45, 'language: залишок');

expectEqual(filterResources([], { query: 'a' }), [], 'порожній вхідний масив');
expectEqual(JSON.stringify(items), before, 'вихідні дані не змінено');

expectEqual(count({ maxMinutes: 45 }), 2, 'maxMinutes 45');
expectEqual(
  summarizeResources(filterResources(items, { maxMinutes: 45 })).totalMinutes,
  75,
  'maxMinutes 45: загалом',
);
expectEqual(count({ maxMinutes: 0 }), 0, 'maxMinutes 0');
expectEqual(count({ maxMinutes: undefined }), 3, 'maxMinutes не задано');

console.log('Усі перевірки пройдено');