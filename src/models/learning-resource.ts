export type ResourceCategory = 'language' | 'tool';

export interface LearningResource {
  readonly id: number;
  title: string;
  category: ResourceCategory;
  durationMinutes: number;
  completed: boolean;
   description?: string;
}