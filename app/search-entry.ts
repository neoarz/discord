export interface SearchEntry {
  readonly path: string;
  readonly title: string;
  readonly trail: readonly string[];
  readonly type: 'page' | 'heading';
  readonly keywords: readonly string[];
  readonly isCommon?: boolean;
}
