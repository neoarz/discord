import { groups, sections } from './catalog';
import { examples, type Example } from './examples';
import { toId, type CatalogEntry, type CatalogGroup } from './groups';
import buildingAMessage from './guides/building-a-message.md?raw';
import installation from './guides/installation.md?raw';
import introduction from './guides/introduction.md?raw';
import screenshots from './guides/screenshots.md?raw';
import themes from './guides/themes.md?raw';
import { parseMarkdown, type MarkdownBlock } from './markdown';
import { reference, findValuesSection, type Field, type Structure } from './reference';
import type { IconName } from '#components/icon';

interface PageLink {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly icon?: IconName;
}

/** Text, list items and table cells may hold inline Markdown. */
export type Block =
  | Exclude<MarkdownBlock, { readonly type: 'heading' | 'code' | 'example' | 'groups' }>
  | { readonly type: 'code'; readonly language: string; readonly load: () => Promise<string> }
  | { readonly type: 'example'; readonly example: Example }
  | { readonly type: 'cards'; readonly links: readonly PageLink[] };

export interface PageSection {
  readonly title: string;
  readonly level: 2 | 3;
  readonly blocks: readonly Block[];
}

export interface Page extends PageLink {
  readonly group: string;
  readonly intro: readonly Block[];
  readonly sections: readonly PageSection[];
  readonly keywords?: readonly string[];
}

const componentPath = ({ name }: CatalogEntry) => `/components/${name}`;

const code = (language: string, value: string): Block => {
  const loaded = Promise.resolve(value);
  return { type: 'code', language, load: () => loaded };
};

function toBlocks(block: Exclude<MarkdownBlock, { readonly type: 'heading' }>): readonly Block[] {
  if (block.type === 'code') return [code(block.language, block.text)];
  if (block.type === 'groups') return [{ type: 'cards', links: sections.find(({ title }) => title === block.section)?.groups.map(({ title, description, icon }) => ({ path: `/components#${toId(title)}`, title, description, icon })) ?? [] }];
  if (block.type === 'example') return examples.filter(({ component, name }) => `${component}/${name}` === block.name).map((example) => ({ type: 'example', example }));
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

const exampleTitle = ({ name }: Example) => name.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

const guide = (path: string, title: string, icon: IconName, description: string, source: string): Page => ({ path, title, icon, group: GETTING_STARTED, description, ...readMarkdown(source) });

export const GUIDES: readonly Page[] = [
  guide('/', 'Introduction', 'book', "Discord's interface as React components.", introduction),
  guide('/installation', 'Installation', 'download', 'Add Discord UI to a React project.', installation),
  guide('/building-a-message', 'Building a Message', 'chat', 'Put a message together, from plain text to an app with buttons.', buildingAMessage),
  guide('/themes', 'Themes', 'paint-palette', 'Use one of Discord\'s four themes, for a page or for a part of it.', themes),
  guide('/screenshots', 'Screenshots', 'camera', 'Save any example as a PNG from a terminal.', screenshots),
  {
    path: '/components',
    title: 'All Components',
    icon: 'grid-square',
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
  const sentences = description.replace(/^([^.]*)\.$/, '$1');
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

function componentPage(group: CatalogGroup, entry: CatalogEntry): Page {
  const note = readMarkdown(noteOf.get(entry.name) ?? '');
  const start = note.sections.findIndex(({ title }) => title === EXAMPLES);
  const own = start < 0 ? note.sections : note.sections.slice(0, start);
  const texts = start < 0 ? [] : note.sections.slice(start + 1);
  const all = examples.filter(({ component }) => component === entry.name);
  const listed = texts.flatMap(({ title, blocks }) => {
    const [name = '', label] = title.split(': ');
    const example = all.find((one) => one.name === name);
    return example ? [{ example, title: label ?? exampleTitle(example), blocks }] : [];
  });
  const shown = [...listed, ...all.filter((example) => listed.every((one) => one.example !== example)).map((example) => ({ example, title: exampleTitle(example), blocks: [] }))];
  const [first, ...others] = shown;
  const structures = reference[entry.name] ?? [];
  const names = structures.flatMap(({ component }) => component ?? []);
  const valueSections = new Set(structures.flatMap(({ fields }) => fields).flatMap(({ values }) => (values && findValuesSection(values, own)) ?? []));
  return {
    path: componentPath(entry),
    title: entry.title,
    description: entry.description,
    icon: group.icon,
    group: group.title,
    intro: [...note.intro, ...(first ? [...first.blocks, { type: 'example', example: first.example } satisfies Block] : [])],
    keywords: [entry.name, ...names, ...(entry.aliases ?? [])],
    sections: [
      ...(names.length > 0 ? [section(IMPORT, [code('ts', `import { ${names.join(', ')} } from 'discord-ui/${entry.name}';`)])] : []),
      ...(others.length > 0 ? [section(EXAMPLES, []), ...others.map(({ example, title, blocks }) => section(title, [...blocks, { type: 'example', example }], 3))] : []),
      ...own.filter((one) => !valueSections.has(one)),
      ...structures.map((structure) => section(structure.title, structureBlocks(structure, own), structure.component ? 2 : 3)),
      ...valueSections,
    ],
  };
}

export const PAGES: readonly Page[] = [...GUIDES, ...groups.flatMap((group) => group.entries.map((entry) => componentPage(group, entry)))];

export const NOT_FOUND: Page = {
  path: '',
  title: 'Page Not Found',
  icon: 'book',
  group: GETTING_STARTED,
  description: 'There is no page at this address. Look for it with the search, or go back to the start.',
  intro: [],
  sections: [],
};

export function findPage(path: string): Page | undefined {
  const clean = path.length > 1 ? path.replace(/\/$/, '') : path;
  return PAGES.find((page) => page.path === clean);
}

export function neighbors(page: Page): { readonly previous?: Page; readonly next?: Page } {
  const index = PAGES.indexOf(page);
  return { previous: PAGES[index - 1], next: PAGES[index + 1] };
}

export function groupOf(path: string): CatalogGroup | undefined {
  return groups.find((group) => group.entries.some((entry) => componentPath(entry) === path));
}

async function blockToMarkdown(block: Block): Promise<string> {
  switch (block.type) {
    case 'text': return block.text;
    case 'list': return block.items.map((item) => `- ${item}`).join('\n');
    case 'callout': return `> **${block.variant === 'info' ? 'Info' : 'Warning'}**\n> ${block.text}`;
    case 'code': return `\`\`\`${block.language}\n${await block.load()}\n\`\`\``;
    case 'example': return `\`\`\`tsx\n${await block.example.source()}\n\`\`\``;
    case 'cards': return block.links.map(({ path, title, description }) => `- [${title}](${path}): ${description}`).join('\n');
    case 'table': return [block.columns, block.columns.map(() => '---'), ...block.rows].map((row) => `| ${row.map((cell) => cell.replaceAll('|', '\\|')).join(' | ')} |`).join('\n');
  }
}

export async function toMarkdown(page: Page): Promise<string> {
  const blocks = (all: readonly Block[]) => Promise.all(all.map(blockToMarkdown));
  const sections = await Promise.all(page.sections.map(async (one) => [`${'#'.repeat(one.level)} ${one.title}`, ...(await blocks(one.blocks))]));
  return `${[`# ${page.title}`, page.description, ...(await blocks(page.intro)), ...sections.flat()].join('\n\n')}\n`;
}
