import type { CSSProperties } from 'react';

const NAMES = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'] as const;
const DECORATIONS: Readonly<Record<number, string>> = { 1: 'bold', 3: 'italic', 4: 'underline', 9: 'line-through', 53: 'overline' };
const RESETS: Readonly<Record<number, string>> = { 21: 'bold', 22: 'bold', 23: 'italic', 24: 'underline', 29: 'line-through', 55: 'overline' };
// eslint-disable-next-line no-control-regex -- the escape character starts every color code
const SEQUENCE = /\u001B\[([0-?]*)[ -/]*([@-~])/g;
const CUBE = [0, 95, 135, 175, 215, 255] as const;

const named = (index: number) => `var(--dc-ansi-${index < 8 ? '' : 'bright-'}${NAMES[index % 8]})`;

/** One of the 256 colors: 16 with a name, a cube of 216, and 24 grays. */
function tableColor(index: number): string | undefined {
  if (!(index >= 0 && index < 256)) return undefined;
  if (index < 16) return named(index);
  if (index >= 232) return `rgb(${Array(3).fill(8 + (index - 232) * 10).join(' ')})`;
  const cell = index - 16;
  return `rgb(${[Math.floor(cell / 36), Math.floor(cell / 6) % 6, cell % 6].map((at) => CUBE[at]).join(' ')})`;
}

interface Look {
  color?: string;
  background?: string;
  readonly decorations: Set<string>;
}

function readColor(codes: number[]): string | undefined {
  const kind = codes.shift();
  if (kind === 5) return tableColor(codes.shift() ?? -1);
  if (kind !== 2) return undefined;
  const rgb = codes.splice(0, 3);
  return rgb.length === 3 && !rgb.some(Number.isNaN) ? `rgb(${rgb.join(' ')})` : undefined;
}

function apply(look: Look, codes: number[]) {
  // Resets apply to the previous span before any colors or decorations in this sequence.
  const additions: Look = { decorations: new Set() };
  while (codes.length > 0) {
    const code = codes.shift() ?? 0;
    if (code === 0) {
      look.color = look.background = undefined;
      look.decorations.clear();
    } else if (code === 39) look.color = undefined;
    else if (code === 49) look.background = undefined;
    else if (RESETS[code]) look.decorations.delete(RESETS[code]);
    else if (code === 38) additions.color = readColor(codes) ?? additions.color;
    else if (code === 48) additions.background = readColor(codes) ?? additions.background;
    else if (code >= 30 && code <= 37) additions.color = named(code - 30);
    else if (code >= 40 && code <= 47) additions.background = named(code - 40);
    else if (code >= 90 && code <= 97) additions.color = named(code - 82);
    else if (code >= 100 && code <= 107) additions.background = named(code - 92);
    else if (DECORATIONS[code]) additions.decorations.add(DECORATIONS[code]);
  }
  look.color = additions.color ?? look.color;
  look.background = additions.background ?? look.background;
  for (const value of additions.decorations) look.decorations.add(value);
}

function toStyle({ color, background, decorations }: Look): CSSProperties {
  return {
    color,
    backgroundColor: background,
    fontWeight: decorations.has('bold') ? 'bold' : undefined,
    fontStyle: decorations.has('italic') ? 'italic' : undefined,
    textDecorationLine: ['underline', 'line-through', 'overline'].filter((line) => decorations.has(line)).join(' ') || undefined,
  };
}

export function CodeBlockAnsi({ text }: { text: string }) {
  const parts: { text: string; style: CSSProperties }[] = [];
  const look: Look = { decorations: new Set() };
  let position = 0;
  for (const match of text.matchAll(SEQUENCE)) {
    parts.push({ text: text.slice(position, match.index), style: toStyle(look) });
    if (match[2] === 'm') apply(look, (match[1] ?? '').split(';').filter(Boolean).map(Number));
    position = match.index + match[0].length;
  }
  parts.push({ text: text.slice(position), style: toStyle(look) });
  return parts.map(({ text: part, style }, index) => part && <span key={index} style={style}>{part}</span>);
}
