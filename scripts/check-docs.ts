import { existsSync, globSync, readFileSync } from 'node:fs';
import { toId } from '../app/groups';
import { parseInline, parseMarkdown, type MarkdownBlock } from '../app/markdown';
import type { Reference } from '../app/reference';

const readReference = (): Reference => JSON.parse(readFileSync('app/reference.json', 'utf8'));
const guides = new Set(['/', '/components', ...globSync('app/guides/*.md').map((path) => `/${path.split('/').at(-1)?.replace('.md', '')}`)]);

function textsOf(block: MarkdownBlock): readonly string[] {
  if (block.type === 'text' || block.type === 'callout') return [block.text];
  if (block.type === 'list') return block.items;
  return block.type === 'table' ? block.rows.flat() : [];
}

function checkPage(folder: string, name: string, reference: Reference, anchors: ReadonlyMap<string, ReadonlySet<string>>): readonly string[] {
  const structures = reference[name] ?? [];
  const problems = structures.flatMap(({ title, fields }) => fields.filter(({ description }) => !description).map((field) => `${title}: ${field.name} needs a comment that describes it`));
  if (!existsSync(`${folder}/docs.md`)) return [...problems, 'it needs a docs.md'];
  const blocks = parseMarkdown(readFileSync(`${folder}/docs.md`, 'utf8'));
  if (blocks[0]?.type !== 'text') problems.push('docs.md must start with text');

  const start = blocks.findIndex((block) => block.type === 'heading' && block.text === 'Examples');
  const listed = blocks.slice(start < 0 ? blocks.length : start + 1).flatMap((block) => (block.type === 'heading' ? [block.text.split(': ')[0] ?? ''] : []));
  const files = globSync(`${folder}/examples/*.tsx`).map((path) => path.split('/').at(-1)?.replace('.tsx', '') ?? '');
  problems.push(...files.filter((file) => !listed.includes(file)).map((file) => `docs.md does not list the example ${file}`), ...listed.filter((file) => !files.includes(file)).map((file) => `docs.md lists the example ${file}, which does not exist`));
  const titles = ['Import', ...structures.map(({ title }) => title), ...blocks.flatMap((block) => (block.type === 'heading' ? [block.text.replace(/^[a-z0-9-]+: /, '')] : []))].map(toId);
  problems.push(...titles.filter((title, index) => titles.indexOf(title) !== index).map((title) => `two headings are named ${title}`));
  const comments = structures.flatMap(({ fields }) => fields.flatMap(({ description }) => description ?? []));
  return [...problems, ...checkLinks([...blocks.flatMap(textsOf), ...comments], name, anchors)];
}

function checkImports(text: string, names: ReadonlySet<string>): readonly string[] {
  return [...text.matchAll(/(?<=['"`])discord\/([\w./-]+)/g)].flatMap(([match, target = '']) => {
    const isKnown = target.startsWith('assets/')
      ? globSync(`${target}{/,.png,.svg,.webp,.gif}`).length > 0
      : names.has(target) || ['styles.css', 'tailwind.css'].includes(target);
    return isKnown ? [] : [`the package has no ${match}`];
  });
}

function checkLinks(texts: readonly string[], name: string, anchors: ReadonlyMap<string, ReadonlySet<string>>): readonly string[] {
  return texts.flatMap(parseInline).flatMap((part) => {
    if (part.type !== 'link' || part.href.startsWith('http')) return [];
    const [path = '', anchor] = part.href.split('#');
    const target = path === '' ? name : path.replace('/components/', '');
    const isKnown = path !== '' && guides.has(path) ? !anchor || headingsOfGuide(path).includes(anchor) : anchors.has(target) && (!anchor || anchors.get(target)?.has(anchor));
    return isKnown ? [] : [`the link ${part.href} leads nowhere`];
  });
}

function headingsOfGuide(path: string): readonly string[] {
  const file = `app/guides${path}.md`;
  return existsSync(file) ? parseMarkdown(readFileSync(file, 'utf8')).flatMap((block) => (block.type === 'heading' ? [toId(block.text)] : [])) : [];
}

/** The ids of the headings on a page, as `app/content.server.ts` writes them: the first example stands above them, without its title. */
function headingsOf(blocks: readonly MarkdownBlock[]): readonly string[] {
  const titles = blocks.flatMap((block) => (block.type === 'heading' ? [block.text] : []));
  const start = titles.indexOf('Examples');
  const examples = start < 0 ? [] : titles.slice(start + 2).map((title) => title.replace(/^[a-z0-9-]+: /, ''));
  return ['Import', ...(start < 0 ? titles : titles.slice(0, start)), ...(examples.length > 0 ? ['Examples', ...examples] : [])].map(toId);
}

function checkDocs(group = '*'): readonly string[] {
  const reference = readReference();
  const folders = new Map(globSync('components/*/*/index.tsx').map((path) => [path.split('/').at(-2) ?? '', path.replace('/index.tsx', '')]));
  const anchors = new Map([...folders].map(([name, folder]) => {
    const note = existsSync(`${folder}/docs.md`) ? parseMarkdown(readFileSync(`${folder}/docs.md`, 'utf8')) : [];
    return [name, new Set([...(reference[name] ?? []).map(({ title }) => toId(title)), ...headingsOf(note)])] as const;
  }));
  const guideProblems = group === '*' ? globSync('app/guides/*.md').flatMap((path) => checkLinks(parseMarkdown(readFileSync(path, 'utf8')).flatMap(textsOf), '', anchors).map((problem) => `${path}: ${problem}`)) : [];
  const names = new Set(folders.keys());
  const importProblems = globSync(group === '*' ? ['README.md', 'app/guides/*.md', 'components/*/*/{index.tsx,docs.md}'] : [`components/${group}/*/{index.tsx,docs.md}`])
    .flatMap((path) => checkImports(readFileSync(path, 'utf8'), names).map((problem) => `${path}: ${problem}`));
  return [
    ...guideProblems,
    ...importProblems,
    ...[...folders].filter(([, folder]) => group === '*' || folder.split('/').at(-2) === group).flatMap(([name, folder]) => checkPage(folder, name, reference, anchors).map((problem) => `${folder}: ${problem}`)),
  ];
}

if (import.meta.main) {
  const problems = process.argv.length > 2 ? process.argv.slice(2).flatMap((group) => checkDocs(group)) : checkDocs();
  console.log(problems.join('\n') || 'The documentation is complete.');
  process.exitCode = problems.length > 0 ? 1 : 0;
}
