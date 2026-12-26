import { createElement, lazy, type ComponentType, type ReactElement } from 'react';

const components = import.meta.glob<{ default: ComponentType }>(['../components/*/*/examples/*.tsx', './guides/examples/*.tsx']);

/** Those of the guides are named `guides/reply`. */
const examples = new Map(
  Object.entries(components).map(([path, load]) => {
    const [component = '', , file = ''] = path.split('/').slice(-3);
    return [`${component}/${file.replace('.tsx', '')}`, lazy(load)];
  }),
);

const isBasic = (name: string) => name.endsWith('/basic');

export const exampleNames: readonly string[] = [...examples.keys()].toSorted((a, b) => Number(isBasic(b)) - Number(isBasic(a)));

export function drawExample(name: string): ReactElement | undefined {
  const example = examples.get(name);
  return example && createElement(example);
}
