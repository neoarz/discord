import { globSync, readFileSync } from 'node:fs';
import { toCatalog, type Meta } from '../app/groups';

const metas = globSync('components/*/*/meta.json').map((path): [string, Meta] => [path, JSON.parse(readFileSync(path, 'utf8'))]);

/** The same list as `app/catalog.ts`, for code that runs outside Vite. */
export const sections = toCatalog(Object.fromEntries(metas));

export const componentNames: readonly string[] = sections.flatMap(({ groups }) => groups.flatMap(({ entries }) => entries.map(({ name }) => name)));
