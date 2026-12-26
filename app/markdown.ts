export type MarkdownBlock =
  | { readonly type: 'heading'; readonly level: 2 | 3; readonly text: string }
  | { readonly type: 'text'; readonly text: string }
  | { readonly type: 'list'; readonly items: readonly string[] }
  | { readonly type: 'callout'; readonly variant: 'info' | 'warning'; readonly text: string }
  | { readonly type: 'code'; readonly language: string; readonly text: string }
  | { readonly type: 'example'; readonly name: string }
  | { readonly type: 'groups'; readonly section: string }
  | { readonly type: 'table'; readonly columns: readonly string[]; readonly rows: readonly (readonly string[])[] };

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll('\\|', '|'));

function parseBlock(source: string): MarkdownBlock {
  const code = /^```(\w*)\n([\s\S]*?)\n?```$/.exec(source);
  if (code) return { type: 'code', language: code[1] ?? '', text: code[2] ?? '' };
  const callout = /^<(Info|Warning)>\n?([\s\S]*?)\n?<\/\1>$/.exec(source);
  if (callout) return { type: 'callout', variant: callout[1] === 'Info' ? 'info' : 'warning', text: (callout[2] ?? '').replaceAll('\n', ' ') };
  const example = /^<Example name="([^"]+)" \/>$/.exec(source);
  if (example) return { type: 'example', name: example[1] ?? '' };
  const groups = /^<Groups section="([^"]+)" \/>$/.exec(source);
  if (groups) return { type: 'groups', section: groups[1] ?? '' };
  const heading = /^(##|###) (.+)$/.exec(source);
  if (heading) return { type: 'heading', level: heading[1] === '##' ? 2 : 3, text: heading[2] ?? '' };
  const lines = source.split('\n');
  if (lines.every((line) => line.startsWith('- '))) return { type: 'list', items: lines.map((line) => line.slice(2)) };
  if (source.startsWith('|')) {
    const [head = '', , ...rows] = lines;
    return { type: 'table', columns: cells(head), rows: rows.map(cells) };
  }
  return { type: 'text', text: lines.join(' ') };
}

export function parseMarkdown(source: string): readonly MarkdownBlock[] {
  return (source.trim().match(/```[\s\S]*?```|\S(?:(?!\n\s*\n)[\s\S])*/g) ?? []).map((block) => block.trim()).filter(Boolean).map(parseBlock);
}

export type Inline = { readonly type: 'text' | 'code' | 'strong'; readonly text: string } | { readonly type: 'link'; readonly text: string; readonly href: string };

export function parseInline(source: string): readonly Inline[] {
  return source.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((part): Inline => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) return { type: 'link', text: link[1] ?? '', href: link[2] ?? '' };
    if (part.length > 2 && part.startsWith('`')) return { type: 'code', text: part.slice(1, -1) };
    if (part.startsWith('**')) return { type: 'strong', text: part.slice(2, -2) };
    return { type: 'text', text: part };
  });
}
