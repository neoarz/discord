import { groups, sections } from './catalog';
import { exampleNames } from './examples';
import { toId, type CatalogEntry, type CatalogGroup } from './groups';
import buildingAMessage from './guides/building-a-message.md?raw';
import installation from './guides/installation.md?raw';
import introduction from './guides/introduction.md?raw';
import screenshots from './guides/screenshots.md?raw';
import themes from './guides/themes.md?raw';
import { parseMarkdown, type MarkdownBlock } from './markdown';
import { reference, findValuesSection, type Field, type Structure } from './reference';
import { toCodeText } from './color-code';
import type { Block, Page, PageLink, PageSection } from './page';
import type { SearchEntry } from './search-entry';
import { ICON_PATHS } from '#components/icon/icon-paths';

const componentPath = ({ name }: CatalogEntry) => `/components/${name}`;

const code = (language: string, text: string): Block => ({ type: 'code', language, code: { text } });

function toBlocks(block: Exclude<MarkdownBlock, { readonly type: 'heading' }>): readonly Block[] {
  if (block.type === 'code') return [code(block.language, block.text)];
  if (block.type === 'groups') return [{ type: 'cards', cards: sections.find(({ title }) => title === block.section)?.groups.map(({ title, description, icon }) => ({ path: `/components#${toId(title)}`, title, description, icon: ICON_PATHS[icon] })) ?? [] }];
  if (block.type === 'example') return [{ type: 'example', name: block.name }];
  return [block];
}

function readMarkdown(source: string): Pick<Page, 'intro' | 'sections'> {
  const intro: Block[] = [];
  const sections: { title: string; level: 2 | 3; blocks: Block[] }[] = [];
  for (const block of parseMarkdown(source)) {
    if (block.type === 'heading') sections.push({ title: block.text, level: block.level, blocks: [] });
    else (sections.at(-1)?.blocks ?? intro).push(...toBlocks(block));
  }
  return { intro, sections };
}

const GETTING_STARTED = 'Getting Started';

const section = (title: string, blocks: readonly Block[], level: 2 | 3 = 2): PageSection => ({ title, level, blocks });

const exampleTitle = (name: string) => name.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

const guide = (path: string, title: string, description: string, source: string): Page => ({ path, title, group: GETTING_STARTED, description, ...readMarkdown(source) });

const GUIDES: readonly Page[] = [
  guide('/', 'Introduction', "Discord's interface as React components.", introduction),
  guide('/installation', 'Installation', 'Add the package to a React project.', installation),
  guide('/building-a-message', 'Building a Message', 'Put a message together, from plain text to an app with buttons.', buildingAMessage),
  guide('/themes', 'Themes', 'Use one of Discord\'s four themes, for a page or for a part of it.', themes),
  guide('/screenshots', 'Screenshots', 'Save any example as a PNG from a terminal.', screenshots),
  {
    path: '/components',
    title: 'All Components',
    group: GETTING_STARTED,
    description: 'Every component, with a link to its page.',
    intro: [],
    sections: groups.map((group) => section(group.title, [
      { type: 'text', text: group.description },
      { type: 'table', columns: ['Component', 'Description'], rows: group.entries.map((entry) => [`[${entry.title}](${componentPath(entry)})`, entry.description]) },
    ])),
  },
];

const notes = import.meta.glob<string>('../components/*/*/docs.md', { eager: true, import: 'default', query: '?raw' });
const noteOf = new Map(Object.entries(notes).map(([path, note]) => [path.split('/').at(-2), note]));

function describeField({ description, condition, default: value }: Field): string {
  const sentences = description.replace(/\.$/, '');
  const extra = [condition && `${condition.charAt(0).toLowerCase()}${condition.slice(1)}`, value !== undefined && `defaults to \`${value}\``].filter(Boolean).join('; ');
  return extra ? `${sentences} (${extra})` : sentences;
}

function structureBlocks({ title, fields, element, without = [] }: Structure, own: readonly PageSection[]): readonly Block[] {
  const rows = fields.map((field) => {
    const values = field.values && findValuesSection(field.values, own);
    const label = `${title.replace(/ Structure$/, '')} ${field.name.replace('?', '')}`.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
    const type = values ? `[${label}](#${toId(values.title)})` : field.type;
    const text = describeField(field);
    return [field.name, type, field.values && !values ? `${text}. One of ${field.values.map((value) => `\`${value}\``).join(', ')}` : text];
  });
  const table: Block = { type: 'table', columns: ['Field', 'Type', 'Description'], rows };
  const others = element ? [{ type: 'text', text: `${fields.length > 0 ? 'It also takes' : 'It takes'} every attribute of the \`<${element}>\` element${without.length > 0 ? `, except ${without.map((name) => `\`${name}\``).join(', ').replace(/, ([^,]*)$/, ' and $1')}` : ''}.` } satisfies Block] : [];
  if (fields.length === 0 && others.length === 0) return [{ type: 'text', text: 'It has no fields.' }];
  return [...(fields.length > 0 ? [table] : []), ...others];
}

const IMPORT = 'Import';
const EXAMPLES = 'Examples';

const keywordsOf = new Map<string, readonly string[]>();

function componentPage(group: CatalogGroup, entry: CatalogEntry): Page {
  const note = readMarkdown(noteOf.get(entry.name) ?? '');
  const start = note.sections.findIndex(({ title }) => title === EXAMPLES);
  const own = start < 0 ? note.sections : note.sections.slice(0, start);
  const texts = start < 0 ? [] : note.sections.slice(start + 1);
  const all = exampleNames.filter((name) => name.startsWith(`${entry.name}/`)).map((name) => name.slice(entry.name.length + 1));
  const listed = texts.flatMap(({ title, blocks }) => {
    const [name = '', label] = title.split(': ');
    const example = all.find((one) => one === name);
    return example ? [{ example, title: label ?? exampleTitle(example), blocks }] : [];
  });
  const shown = [...listed, ...all.filter((example) => listed.every((one) => one.example !== example)).map((example) => ({ example, title: exampleTitle(example), blocks: [] }))];
  const [first, ...others] = shown;
  const structures = reference[entry.name] ?? [];
  const names = structures.flatMap(({ component }) => component ?? []);
  const valueSections = new Set(structures.flatMap(({ fields }) => fields).flatMap(({ values }) => (values && findValuesSection(values, own)) ?? []));
  keywordsOf.set(componentPath(entry), [entry.name, ...names, ...(entry.aliases ?? [])].map((name) => name.toLowerCase()));
  return {
    path: componentPath(entry),
    title: entry.title,
    description: entry.description,
    group: group.title,
    intro: [...note.intro, ...(first ? [...first.blocks, { type: 'example', name: `${entry.name}/${first.example}` } satisfies Block] : [])],
    sections: [
      ...(names.length > 0 ? [section(IMPORT, [code('ts', `import { ${names.join(', ')} } from 'discord/${entry.name}';`)])] : []),
      ...(others.length > 0 ? [section(EXAMPLES, []), ...others.map(({ example, title, blocks }) => section(title, [...blocks, { type: 'example', name: `${entry.name}/${example}` }], 3))] : []),
      ...own.filter((one) => !valueSections.has(one)),
      ...structures.map((structure) => section(structure.title, structureBlocks(structure, own), structure.component ? 2 : 3)),
      ...valueSections,
    ],
  };
}

const PAGES: readonly Page[] = [...GUIDES, ...groups.flatMap((group) => group.entries.map((entry) => componentPage(group, entry)))];

const PAGE_OF = new Map(PAGES.map((page, index) => [page.path, index]));

const toLink = (page: Page | undefined): PageLink | undefined => page && { path: page.path, title: page.title };

export async function readPage(path: string): Promise<Page | undefined> {
  const index = PAGE_OF.get(path.length > 1 ? path.replace(/\/$/, '') : path);
  const page = index === undefined ? undefined : PAGES[index];
  if (index === undefined || !page) return undefined;
  const color = (blocks: readonly Block[]) => Promise.all(blocks.map(async (block) => (block.type === 'code' ? { ...block, code: await toCodeText(block.code.text, block.language) } : block)));
  return {
    ...page,
    intro: await color(page.intro),
    sections: await Promise.all(page.sections.map(async (one) => ({ ...one, blocks: await color(one.blocks) }))),
    previous: toLink(PAGES[index - 1]),
    next: toLink(PAGES[index + 1]),
  };
}

/** Sections that every component has. They only come up together with the name of one. */
const COMMON_SECTIONS: ReadonlySet<string> = new Set([IMPORT, EXAMPLES]);

export const searchEntries: readonly SearchEntry[] = PAGES.flatMap((page): readonly SearchEntry[] => {
  const tab = sections.find(({ groups }) => groups.some(({ title }) => title === page.group))?.title ?? 'Home';
  return [
    { path: page.path, title: page.title, trail: [tab, page.group], type: 'page', keywords: keywordsOf.get(page.path) ?? [] },
    ...page.sections.map(({ title }): SearchEntry => ({ path: `${page.path}#${toId(title)}`, title, trail: [page.group, page.title], type: 'heading', keywords: [], isCommon: COMMON_SECTIONS.has(title) || undefined })),
  ];
});
