import { loadExampleCode } from './example-code';
import type { MarkdownBlock } from './markdown';
import type { IconPath } from '#components/icon/icon-paths';

export interface PageLink {
  readonly path: string;
  readonly title: string;
}

export interface Card extends PageLink {
  readonly description: string;
  readonly icon: readonly IconPath[];
}

export interface CodeText {
  readonly text: string;
  readonly html?: string;
}

/** Text, list items and table cells may hold inline Markdown. */
export type Block =
  | Exclude<MarkdownBlock, { readonly type: 'heading' | 'code' | 'example' | 'groups' }>
  | { readonly type: 'code'; readonly language: string; readonly code: CodeText }
  | { readonly type: 'example'; readonly name: string }
  | { readonly type: 'cards'; readonly cards: readonly Card[] };

export interface PageSection {
  readonly title: string;
  readonly level: 2 | 3;
  readonly blocks: readonly Block[];
}

export interface Page extends PageLink {
  readonly description: string;
  readonly group: string;
  readonly intro: readonly Block[];
  readonly sections: readonly PageSection[];
  readonly previous?: PageLink;
  readonly next?: PageLink;
}

export const NOT_FOUND: Page = {
  path: '',
  title: 'Page Not Found',
  group: 'Getting Started',
  description: 'There is no page at this address. Look for it with the search, or go back to the start.',
  intro: [],
  sections: [],
};

async function blockToMarkdown(block: Block): Promise<string> {
  switch (block.type) {
    case 'text': return block.text;
    case 'list': return block.items.map((item) => `- ${item}`).join('\n');
    case 'callout': return `> **${block.variant === 'info' ? 'Info' : 'Warning'}**\n> ${block.text}`;
    case 'code': return `\`\`\`${block.language}\n${block.code.text}\n\`\`\``;
    case 'example': return `\`\`\`tsx\n${(await loadExampleCode(block.name)).text}\n\`\`\``;
    case 'cards': return block.cards.map(({ path, title, description }) => `- [${title}](${path}): ${description}`).join('\n');
    case 'table': return [block.columns, block.columns.map(() => '---'), ...block.rows].map((row) => `| ${row.map((cell) => cell.replaceAll('|', '\\|')).join(' | ')} |`).join('\n');
  }
}

export async function toMarkdown(page: Page): Promise<string> {
  const base = new URL(import.meta.env.BASE_URL, window.location.origin);
  const blocks = (all: readonly Block[]) => Promise.all(all.map(async (block) => {
    const text = await blockToMarkdown(block);
    if (block.type === 'code' || block.type === 'example') return text;
    return text.replace(/(\[[^\]]+\]\()\/(?!\/)/g, `$1${base.href}`);
  }));
  const sections = await Promise.all(page.sections.map(async (one) => [`${'#'.repeat(one.level)} ${one.title}`, ...(await blocks(one.blocks))]));
  return `${[`# ${page.title}`, page.description, ...(await blocks(page.intro)), ...sections.flat()].join('\n\n')}\n`;
}
