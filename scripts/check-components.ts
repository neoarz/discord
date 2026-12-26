import { existsSync, globSync, readFileSync } from 'node:fs';
import ts from 'typescript';
import { SECTIONS, toId } from '../app/groups';
import { reference } from '../app/reference';

const ROOT = 'components';
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const REPLACED_WORDS: Readonly<Record<string, string>> = {
  guild: 'server', bot: 'app', dm: 'direct-message', dialog: 'modal', popup: 'popout', dropdown: 'select',
};
const REPLACED_PROPS: Readonly<Record<string, string>> = {
  tone: 'variant', kind: 'type', danger: 'variant="danger"', active: 'selected or hovered', mentions: 'mentionCount',
};
/** Discord itself says "Guild" on this page. */
const DISCORD_SPELLING = new Set(['server-linked-guild-settings']);

const pascal = (name: string) => name.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('');

function globalNames(): ReadonlySet<string> {
  const folder = 'node_modules/typescript/lib';
  const source = ['lib.dom.d.ts', 'lib.es5.d.ts', 'lib.es2015.collection.d.ts'].map((file) => readFileSync(`${folder}/${file}`, 'utf8')).join('\n');
  return new Set([...source.matchAll(/^declare (?:var|function) ([A-Z]\w*)/gm)].map(([, name]) => name ?? ''));
}

function exportedNodes(path: string): readonly ts.Statement[] {
  const file = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
  return file.statements.filter((node) => ts.canHaveModifiers(node) && ts.getModifiers(node)?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword));
}

function propNames(node: ts.Statement): readonly string[] {
  if (!ts.isInterfaceDeclaration(node) || !node.name.text.endsWith('Props')) return [];
  return node.members.flatMap(({ name }) => (name && ts.isIdentifier(name) ? [name.text] : []));
}

function propProblem(prop: string): string | undefined {
  if (REPLACED_PROPS[prop]) return `use ${REPLACED_PROPS[prop]} instead of the prop "${prop}"`;
  if (/^(is|hide|no)[A-Z]/.test(prop)) return `the prop "${prop}" must be a positive adjective or start with "show"`;
  return undefined;
}

function checkSource(path: string, name: string): readonly string[] {
  const starts = [pascal(name), pascal(name.replace(/s$/, ''))];
  return exportedNodes(path).flatMap((node) => {
    const problems = propNames(node).flatMap((prop) => propProblem(prop) ?? []);
    const component = ts.isFunctionDeclaration(node) ? (node.name?.text ?? '') : '';
    if (/^[A-Z]/.test(component) && !starts.some((start) => component.startsWith(start))) problems.push(`${component} must start with ${starts[0]}`);
    return problems;
  });
}

/** The name of a file must say which component it belongs to, so that it can be found by name alone. */
function checkParts(folder: string, name: string): readonly string[] {
  return globSync(`${folder}/*.{ts,tsx}`).flatMap((path) => {
    const file = path.split('/').at(-1) ?? '';
    const problems = file === 'index.tsx' || file.startsWith(`${name}-`) ? [] : [`${file} must start with ${name}-`];
    if (/from '\.(\/index)?'/.test(readFileSync(path, 'utf8'))) problems.push(`${file} must import from #components/${name}`);
    return problems;
  });
}

function checkExamples(folder: string, name: string): readonly string[] {
  const files = globSync(`${folder}/examples/*.tsx`);
  if (files.length === 0) return ['it needs an example'];
  return files.flatMap((path) => {
    const expected = pascal(name) + pascal(path.split('/').at(-1)?.replace('.tsx', '') ?? '');
    return readFileSync(path, 'utf8').includes(`export default function ${expected}(`) ? [] : [`${path} must export ${expected}`];
  });
}

function checkName(name: string, globals: ReadonlySet<string>): readonly string[] {
  if (!NAME.test(name)) return ['the name must be kebab-case'];
  if (globals.has(pascal(name))) return [`${pascal(name)} is already a browser or JavaScript name`];
  if (DISCORD_SPELLING.has(name)) return [];
  return name.split('-').flatMap((word) => (REPLACED_WORDS[word] ? [`use "${REPLACED_WORDS[word]}" instead of "${word}"`] : []));
}

function checkClassName(name: string): readonly string[] {
  const main = reference[name]?.find(({ component }) => component === pascal(name));
  const isAccepted = main?.element ? !main.without?.includes('className') : main?.fields.some((field) => field.name === 'className?');
  return isAccepted ? [] : [`${pascal(name)} must accept className`];
}

/** Tailwind silently skips a color it does not know. */
function checkColors(): readonly string[] {
  const css = readFileSync('styles/theme.css', 'utf8');
  return globSync('{app,components}/**/*.tsx').flatMap((path) =>
    [...readFileSync(path, 'utf8').matchAll(/(?<=[\s'"`:])(?:bg|text|border|fill|stroke|outline|ring|shadow|from|to|via)-(?:[trblxy]-)?(dc-[a-z0-9-]+)/g)]
      .filter(([, color]) => !new RegExp(`--[a-z-]*${color}:`).test(css))
      .map(([match]) => `${path}: styles/theme.css has no ${match}`),
  );
}

export function checkComponents(): readonly string[] {
  const globals = globalNames();
  const tsconfig = readFileSync('tsconfig.json', 'utf8');
  const groups = new Set(SECTIONS.flatMap((section) => section.groups.map(({ title }) => toId(title))));
  const seen = new Set<string>();
  const problems = globSync(`${ROOT}/*/*`, { exclude: ['**/.DS_Store'] }).flatMap((folder) => {
    const [group = '', name = ''] = folder.split('/').slice(-2);
    const found = [...checkName(name, globals)];
    if (!groups.has(group)) found.push(`app/groups.ts has no group for the folder ${group}`);
    if (!tsconfig.includes(`./${ROOT}/${group}/*`)) found.push(`add "./${ROOT}/${group}/*" to the paths in tsconfig.json`);
    if (seen.has(name)) found.push('another group already has this name');
    seen.add(name);
    if (!existsSync(`${folder}/meta.json`)) found.push('it needs a meta.json');
    if (!existsSync(`${folder}/index.tsx`)) return [...found, 'it needs an index.tsx'].map((problem) => `${folder}: ${problem}`);
    return [...found, ...checkSource(`${folder}/index.tsx`, name), ...checkParts(folder, name), ...checkExamples(folder, name), ...checkClassName(name)].map((problem) => `${folder}: ${problem}`);
  });
  return [...problems, ...checkColors()];
}

if (import.meta.main) {
  const problems = checkComponents();
  console.log(problems.join('\n') || 'The components are consistent.');
  process.exitCode = problems.length > 0 ? 1 : 0;
}
