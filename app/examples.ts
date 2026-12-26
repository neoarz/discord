import { lazy, type ComponentType } from 'react';

const components = import.meta.glob<{ default: ComponentType }>(['../components/*/*/examples/*.tsx', './guides/examples/*.tsx']);
const sources = import.meta.glob<string>(['../components/*/*/examples/*.tsx', './guides/examples/*.tsx'], { import: 'default', query: '?raw' });

export interface Example {
  readonly component: string;
  readonly name: string;
  readonly source: () => Promise<string>;
  readonly Example: ComponentType;
}

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let promise: Promise<T> | undefined;
  return () => (promise ??= load());
}

const isBasic = ({ name }: Example) => name === 'basic';

export const examples: readonly Example[] = Object.entries(components)
  .map(([path, load]) => {
    // Those of the guides are named `guides/reply`.
    const [component = '', , file = ''] = path.split('/').slice(-3);
    const loadSource = sources[path];
    return { component, name: file.replace('.tsx', ''), source: once(async () => (await loadSource?.())?.trim().replaceAll('#components/', 'discord-ui/').replaceAll(/'#(assets\/[^']+)\.\w+'/g, "'discord-ui/$1'") ?? ''), Example: lazy(load) };
  })
  .toSorted((a, b) => Number(isBasic(b)) - Number(isBasic(a)));
