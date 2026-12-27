import { createElement, lazy, type ComponentType, type ReactElement } from 'react';

const components = import.meta.glob<{ default: ComponentType }>(['../components/*/*/examples/*.tsx', './guides/examples/*.tsx']);

const MESSAGE_PAGES: ReadonlySet<string> = new Set(['chat', 'guides', 'message', 'message-actions', 'quest-bar', 'system-message']);

export function messageBackgroundClass(name: string) {
  const [component = ''] = name.split('/');
  return MESSAGE_PAGES.has(component) ? undefined : '[--dc-message-background-hover:transparent]';
}

type Example = Awaited<ReturnType<(typeof components)[string]>>;

/** Loads once. A loaded one is given at once, because React shows what it has to wait for 300 ms late. */
function toExample(load: () => Promise<Example>) {
  let loaded: Example | undefined;
  let loading: Promise<Example> | undefined;
  const loadOnce = () => {
    loading ??= load().then((example) => (loaded = example));
    // A failed load is tried again the next time.
    loading.catch(() => (loading = undefined));
    return loading;
  };
  const atOnce = (example: Example) => ({ then: (resolve: (value: Example) => void) => resolve(example) }) as Promise<Example>;
  return { load: loadOnce, Component: lazy(() => (loaded ? atOnce(loaded) : loadOnce())) };
}

/** Those of the guides are named `guides/reply`. */
const examples = new Map(
  Object.entries(components).map(([path, load]) => {
    const [component = '', , file = ''] = path.split('/').slice(-3);
    return [`${component}/${file.replace('.tsx', '')}`, toExample(load)];
  }),
);

const isBasic = (name: string) => name.endsWith('/basic');

export const exampleNames: readonly string[] = [...examples.keys()].toSorted((a, b) => Number(isBasic(b)) - Number(isBasic(a)));

export function drawExample(name: string): ReactElement | undefined {
  const example = examples.get(name);
  return example && createElement(example.Component);
}

/** Drawing an example shows its own error, so one that does not load is no reason to hold back the page. */
export async function loadExamples(names: readonly string[]): Promise<void> {
  await Promise.allSettled(names.map((name) => examples.get(name)?.load()));
}

export const examplesOfPath = (path: string): readonly string[] => {
  const component = /\/components\/([^/]+)/.exec(path)?.[1];
  return component ? exampleNames.filter((name) => name.startsWith(`${component}/`)) : [];
};
