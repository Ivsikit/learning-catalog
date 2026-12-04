import type { LearningResource } from '../src/models/learning-resource.ts';
import { summarizeResources } from '../src/utils/summarize-resources.ts';

function expectEqual(actual: unknown, expected: unknown, name: string): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${name}: очікували ${e}, отримали ${a}`);
}

const sample: LearningResource[] = [
  { id: 1, title: 'A', category: 'language', durationMinutes: 30, completed: true },
  { id: 2, title: 'B', category: 'language', durationMinutes: 45, completed: false },
  { id: 3, title: 'C', category: 'tool', durationMinutes: 60, completed: false },
];

expectEqual(summarizeResources(sample), {
  count: 3, totalMinutes: 135, completedCount: 1, remainingMinutes: 105,
}, 'звичайний набір');

expectEqual(summarizeResources([]), {
  count: 0, totalMinutes: 0, completedCount: 0, remainingMinutes: 0,
}, 'порожній набір');

console.log('Усі перевірки пройдено');