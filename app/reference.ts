import json from './reference.json';

export interface Field {
  readonly name: string;
  readonly type: string;
  readonly description: string;
  readonly default?: string;
  readonly condition?: string;
  readonly values?: readonly string[];
}

export interface Structure {
  readonly title: string;
  readonly fields: readonly Field[];
  /** The component that takes these props. Without one it is an object inside them. */
  readonly component?: string;
  readonly element?: string;
  readonly without?: readonly string[];
}

export type Reference = Readonly<Record<string, readonly Structure[]>>;

interface TextSection {
  readonly title: string;
  readonly blocks: readonly ({ readonly type: 'table'; readonly rows: readonly (readonly string[])[] } | { readonly type: string })[];
}

export function findValuesSection<Section extends TextSection>(values: readonly string[], sections: readonly Section[]): Section | undefined {
  return sections.find(({ blocks }) => blocks.some((block) => 'rows' in block && values.every((value) => block.rows.some(([first]) => first?.includes(`\`${value}\``)))));
}

/** Written by `bun run reference`. */
export const reference: Reference = json;
