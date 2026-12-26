import type { CodeText } from './page';

const codes = import.meta.glob<CodeText>(['../components/*/*/examples/*.tsx', './guides/examples/*.tsx'], { import: 'default', query: '?colored' });

const loaders = new Map(Object.entries(codes).map(([path, load]) => [path.split('/').slice(-3).filter((part) => part !== 'examples').join('/').replace('.tsx', ''), load]));

export async function loadExampleCode(name: string): Promise<CodeText> {
  return (await loaders.get(name)?.()) ?? { text: '' };
}
