import type { LearningResource } from '../models/learning-resource';

export const resources: LearningResource[] = [
  { id: 1, title: 'Основи JavaScript',
    category: 'language', durationMinutes: 30, completed: true },
  { id: 2, title: 'Типізація TypeScript',
    category: 'language', durationMinutes: 45, completed: false },
  { id: 3, title: 'Робота з Git',
    category: 'tool', durationMinutes: 60, completed: false },
      { id: 4, title: 'Практика DOM',
    category: 'tool', durationMinutes: 20, completed: false },
];