import type { LearningResource } from '../models/learning-resource';
import type { CatalogOptions } from '../models/catalog-options';

export function filterResources(
  items: readonly LearningResource[],
  options: CatalogOptions = {},
): LearningResource[] {
  const query = (options.query ?? '').trim().toLowerCase();
    return items.filter(item => {
    const titleMatches = item.title.toLowerCase().includes(query);
    const categoryMatches = options.category === undefined
      || item.category === options.category;
    const durationMatches = options.maxMinutes === undefined
      || item.durationMinutes <= options.maxMinutes;
    return titleMatches && categoryMatches && durationMatches;
  });
}