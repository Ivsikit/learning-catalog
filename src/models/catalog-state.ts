import type {
  LearningResource,
  ResourceCategory,
} from './learning-resource';
import type { CatalogOptions } from './catalog-options';

export interface ResourceDraft {
  title: string;
  category: ResourceCategory;
  durationMinutes: number;
  description?: string;
}

export interface CatalogState {
  items: LearningResource[];
  filters: CatalogOptions;
  nextId: number;
  selectedId?: number;
  editingId?: number;
  message: string;
}