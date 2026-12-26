import { toCatalog, type CatalogGroup, type Meta } from './groups';

export const sections = toCatalog(import.meta.glob<Meta>('../components/*/*/meta.json', { eager: true, import: 'default' }));
export const groups: readonly CatalogGroup[] = sections.flatMap((section) => section.groups);
export const entries = groups.flatMap((group) => group.entries);
