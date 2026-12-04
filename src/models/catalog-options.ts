import type { ResourceCategory } from './learning-resource';

export interface CatalogOptions {
  query?: string;
  category?: ResourceCategory;
  maxMinutes?: number;
}