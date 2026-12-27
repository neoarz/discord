import { MENTION_CHANNEL_TYPES, type MentionChannelType, type MentionProps } from '#components/mention';
import { emojiValue, splitEmoji } from './markdown-emoji';
import { isTimestamp } from './markdown-timestamp';

export type MarkdownType = 'message' | 'automod' | 'app-message' | 'text-display' | 'embed' | 'embed-title' | 'embed-title-link' | 'embed-field' | 'poll' | 'reply' | 'thread-preview' | 'preview' | 'event' | 'bio' | 'topic' | 'voice-status';

export type MarkdownNode =
  | { readonly type: 'text'; readonly content: string }
  | { readonly type: 'inline-code'; readonly content: string }
  | { readonly type: 'strong' | 'em' | 'u' | 's' | 'spoiler' | 'quote' | 'subtext' | 'paragraph'; readonly content: readonly MarkdownNode[] }
  | { readonly type: 'heading'; readonly level: number; readonly content: readonly MarkdownNode[] }
  | { readonly type: 'list'; /** Number of the first item. Leave out for bullets. */ readonly start?: number; readonly items: readonly (readonly MarkdownNode[])[] }
  | { readonly type: 'link'; readonly url: string; readonly title?: string; readonly content: readonly MarkdownNode[] }
  | { readonly type: 'code-block'; readonly language: string; readonly content: string }
  | { readonly type: 'mention'; readonly mention: NonNullable<MentionProps['type']>; readonly unresolved?: boolean; readonly name: string; readonly color?: string; readonly channelType?: MentionChannelType }
  | { readonly type: 'attachment'; readonly url: string; readonly name: string }
  | { readonly type: 'timestamp'; readonly time: string; readonly date?: string }
  | { readonly type: 'unix-time'; readonly seconds: number; readonly format?: string }
  | { readonly type: 'emoji'; readonly value: string; readonly name?: string }
  | { readonly type: 'break' | 'newline' };

interface Place {
  readonly rules: readonly Rule[];
  readonly message?: boolean;
  readonly headings?: boolean;
  readonly lists?: boolean;
  /** Links with their own words, as in `[words](url)`. */
  readonly maskedLinks?: boolean;
  readonly emojiInLinks?: boolean;
  readonly labelRules?: readonly Rule[];
  /** Everything on one line. */
  readonly singleLine?: boolean;
}

interface State extends Place {
  /** What was matched right before. Headings, lists and quotes only start after a line break. */
  readonly previous: string;
  /** False inside a list item with an empty line. Only paragraphs are read there. */
  readonly inline: boolean;
  readonly escapes: boolean;
  readonly subtext: boolean;
  readonly inQuote: boolean;
  readonly listLevel: number;
}

interface Rule {
  /** The characters it can start with. */
  readonly starts?: string;
  readonly match: (text: string, state: State) => RegExpExecArray | null;
  readonly parse: (match: RegExpExecArray, state: State) => MarkdownNode | readonly MarkdownNode[];
}

const text = (content: string): MarkdownNode => ({ type: 'text', content });

function inline(pattern: RegExp): Rule['match'] {
  return (source, state) => (state.inline ? pattern.exec(source) : null);
}

function parse(source: string, state: State): MarkdownNode[] {
  const nodes: MarkdownNode[] = [];
  let rest = source;
  let current = state;
  while (rest !== '') {
    for (const rule of state.rules) {
      if (rule.starts && !rule.starts.includes(rest.charAt(0))) continue;
      const match = rule.match(rest, current);
      if (!match) continue;
      nodes.push(...[rule.parse(match, current)].flat());
      current = { ...current, previous: match[0] };
      rest = rest.slice(match[0].length);
      break;
    }
  }
  return nodes;
}

const parseInline = (source: string, state: State) => parse(source, { ...state, inline: true });

const isLineStart = ({ previous }: State) => previous === '' || previous.endsWith('\n');

const HEADING: Rule = {
  starts: ' #',
  match: (source, state) => (state.headings && isLineStart(state) ? /^ *(#{1,3})(?:\s+)((?!\s*#{1,3}\s)[^\n]+?)#*\s*(?:\n|$)/.exec(source) : null),
  parse: ([, marks = '', content = ''], state) => ({ type: 'heading', level: marks.length, content: parseInline(content.trim(), state) }),
};

const SUBTEXT: Rule = {
  starts: '-',
  match: (source, state) => (state.subtext && isLineStart(state) ? /^ *-# +((?!-#)[^\n]+)(?:\n|$)/.exec(source) : null),
  parse: ([, content = ''], state) => ({ type: 'subtext', content: parseInline(content.trim(), { ...state, subtext: false }) }),
};

/** An emoji, or `[name|value]` between `<:` and `:>`. Ours: Discord writes `<:name:id>`. */
const CUSTOM_EMOJI: Rule = {
  starts: '<',
  match: (source) => /^<:(?:([^|>]+)\|)?([^>]+):>/.exec(source),
  parse: ([, name, value = '']) => ({ type: 'emoji', value, name }),
};

/** `<a:name:id>` moves. */
const DISCORD_EMOJI: Rule = {
  starts: '<',
  match: (source) => /^<(a?):(\w+):(\d+)>/.exec(source),
  parse: ([, animated, name, id]) => ({ type: 'emoji', value: `https://cdn.discordapp.com/emojis/${id}.webp?size=48${animated ? '&animated=true' : ''}`, name }),
};

const CODE_FENCE = /^```(?:([a-z0-9_+\-.#]+?)\n)?\n*([^\n][^]*?)\n*```/i;

const CODE_BLOCK: Rule = {
  starts: '`',
  match: (source) => CODE_FENCE.exec(source),
  parse: ([, language = '', content = '']) => ({ type: 'code-block', language, content }),
};

const QUOTE: Rule = {
  starts: ' >',
  match: (source, state) => (state.inQuote || !/^$|\n *$/.test(state.previous) ? null : /^( *>>> +([\s\S]*))|^( *>(?!>>) +[^\n]*(\n *>(?!>>) +[^\n]*)*\n?)/.exec(source)),
  parse: ([source], state) => {
    const isLong = /^ *>>> ?/.test(source);
    const quoted = source.replace(isLong ? /^ *>>> ?/ : /^ *> ?/gm, '');
    const content = parse(quoted, { ...state, inQuote: true, inline: isLong ? state.inline : true });
    return { type: 'quote', content: content.length > 0 ? content : [text(' ')] };
  },
};

const MARKER = String.raw`(?:[*-]|\d+\.)`;
const LIST = new RegExp(String.raw`^( *)(${MARKER}) [\s\S]+?(?:\n(?! )(?!\1${MARKER} )|$)`);
const LIST_AFTER_NEWLINE = new RegExp(`^\\n${LIST.source.slice(1)}`);
const ITEM_START = new RegExp(`^( *)${MARKER} +`);
const MAX_LIST_LEVEL = 11;
const MAX_LIST_START = 1e9;

function matchList(source: string, { lists, listLevel, previous }: State): RegExpExecArray | null {
  if (!lists || listLevel >= MAX_LIST_LEVEL) return null;
  if (source.startsWith('\n')) return previous === '' || /\n *$/.test(previous) ? null : LIST_AFTER_NEWLINE.exec(source);
  const lineStart = /(?:^|\n)( *)$/.exec(previous);
  return lineStart && !/^[^\S\n\r]+$/.test(lineStart[0]) ? LIST.exec(source) : null;
}

/** Items may be one space further in than the first one. Deeper lines belong to the item above. */
function splitItems(list: string): readonly string[] {
  const [marker = '', { length: indent } = ''] = ITEM_START.exec(list) ?? [];
  const spaces = ` {${indent},${indent + 1}}`;
  const items = list.match(new RegExp(`${spaces}${MARKER} +[^\\n]*(?:\\n(?!${spaces}${MARKER} )[^\\n]*)*(?:\\n|$)`, 'gm')) ?? [];
  return items.map((item) => item.replace(ITEM_START, '').replace(new RegExp(`^ {1,${marker.length}}`, 'gm'), ''));
}

function trimLineEnd(node: MarkdownNode): MarkdownNode {
  return node.type === 'text' ? text(node.content.replace(/\n+\s*$/, '')) : node;
}

const LIST_RULE: Rule = {
  starts: '\n *-0123456789',
  match: matchList,
  parse: ([source, , marker = ''], state) => {
    const items = splitItems(source.replace(/^\n/, '').replace(/\n{2,}$/, '\n'));
    let isSpaced = false;
    return {
      type: 'list',
      start: marker.length > 1 ? Math.min(MAX_LIST_START, Math.max(1, Number(marker.slice(0, -1)))) : undefined,
      items: items.map((item, index) => {
        isSpaced = item.includes('\n\n') || (index === items.length - 1 && isSpaced);
        const content = item.replace(/ *\n$/, isSpaced ? '\n\n' : '');
        return parse(content, { ...state, headings: false, inline: !isSpaced, listLevel: state.listLevel + 1 }).map(trimLineEnd);
      }),
    };
  },
};

const NEWLINE: Rule = {
  starts: '\n',
  match: (source, state) => (state.inline ? null : /^(?:\n *)*\n/.exec(source)),
  parse: () => ({ type: 'newline' }),
};

const PARAGRAPH: Rule = {
  match: (source, state) => (state.inline ? null : /^((?:[^\n]|\n(?! *\n))+)(?:\n *)+\n/.exec(source)),
  parse: ([, content = ''], state) => ({ type: 'paragraph', content: parseInline(content, state) }),
};

const ESCAPE: Rule = {
  starts: '\\',
  match: (source, state) => (state.escapes && state.inline ? /^\\([^0-9A-Za-z\s])/.exec(source) : null),
  parse: ([, character = '']) => text(character),
};

const PROTOCOLS = new Set(['http:', 'https:', 'discord:', 'tel:', 'sms:', 'mailto:']);
const INVISIBLE = /[\p{Cf}\p{Zl}\p{Zp}\u034f\u17b4\u17b5\u1160\u3164\uffa0]|[^\P{Cc}\n]|[^\P{Zs} ]/gu;
/** Characters that stay `%20` and the like, because they would be misleading or invisible. */
const STAYS_ENCODED = /[\0-!#-,./:;=?@[-^`{-}\x7f\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800\u{1f50f}\u{1f510}\u{1f512}\u{1f513}]/u;

function decode(encoded: string): string | null {
  try {
    return decodeURIComponent(encoded);
  } catch {
    return null;
  }
}

function readable(part: string): string {
  if (decode(part) === null) return part;
  return part.replace(/(?:%[0-9a-f]{2})+/gi, (run) => Array.from(decode(run) ?? run, (character) => (STAYS_ENCODED.test(character) ? encodeURIComponent(character) : character)).join(''));
}

/** The address as Discord shows it, or null when it does not make a link of it. */
function readUrl(address: string, raw = address): { readonly url: string; readonly shown: string } | null {
  if (address.replace(INVISIBLE, '') !== address || !URL.canParse(address)) return null;
  const { protocol, username, password, host, hostname, pathname, search, hash, href } = new URL(address);
  if (!PROTOCOLS.has(protocol)) return null;
  if (raw.includes('\\') && (hostname === 'discord.gg' || (/(^|\.)discord(app)?\.com$/.test(hostname) && pathname.startsWith('/invite/')))) return null;
  if (protocol.startsWith('http')) {
    const [, empty, domain = ''] = address.split('/');
    if (empty !== '' || hostname === '' || decode(domain) !== domain) return null;
  }
  if ([pathname, search, hash].some((part) => /%25/.test(part) && decode(part) !== null)) return null;
  const start = `${protocol}${href.startsWith('//', protocol.length) ? '//' : ''}`;
  const login = username || password ? `${username}${password && `:${password}`}@` : '';
  const end = host + readable(pathname) + readable(search) + readable(hash);
  return { url: start + login + end, shown: start + end };
}

function parseUrl([, address = '']: RegExpExecArray): MarkdownNode {
  const link = readUrl(address);
  return link ? { type: 'link', url: link.url, content: [text(link.shown)] } : text(address);
}

const AUTOLINK: Rule = { starts: '<', match: inline(/^<([^: >]+:\/[^ >]+)>/), parse: parseUrl };

const EMAIL: Rule = {
  starts: '<',
  match: inline(/^<([^\s<>@]+@[^\s<>@]+\.[^\s<>@]+)>/),
  parse: ([, address = '']) => ({ type: 'link', url: address.startsWith('mailto:') ? address : `mailto:${address}`, content: [text(address)] }),
};

const PHONE: Rule = {
  starts: '<',
  match: inline(/^<((?:(?:tel|sms):\+?|\+)(?:(?:[0-9]|\([0-9]+\)))(?:[- ./]?(?:[0-9]|\([0-9]+\)))+)>/),
  parse: ([, number = '']) => {
    const dialed = number.replaceAll(/[ /]+/g, '-');
    return { type: 'link', url: /^(?:tel|sms):/.test(dialed) ? dialed : `tel:${dialed}`, content: [text(number)] };
  },
};

/** One closing parenthesis at the end is left out when none opened for it. */
function withoutLooseParenthesis(address: string): string {
  const [end = ''] = /\)*$/.exec(address) ?? [];
  return end.length > address.split('(').length - 1 ? address.slice(0, -1) : address;
}

const UNKNOWN_CHANNEL: MarkdownNode = { type: 'mention', mention: 'channel', name: 'unknown', unresolved: true };

const CHANNEL_URL: Rule = {
  starts: 'h',
  match: (source) => /^https:\/\/(?:(?:canary\.|ptb\.)?discord(?:app)?\.com|staging\.discord\.co)\/channels\/(?:\d+|@me)\/\d+(?:\/threads\/\d+\/\d+|\/\d+)?(?![\d/])(?:\?[\w%=&+-]+)?/.exec(source),
  parse: () => UNKNOWN_CHANNEL,
};

const ATTACHMENT: Rule = {
  starts: 'h',
  match: (source) => /^https:\/\/(?:[\w-]+\.)*(?:(?:media|images)(?:-[a-zA-Z0-9]+)?\.discordapp\.net|cdn(?:-[a-zA-Z0-9]+)?\.discordapp\.com)\/(?:ephemeral-)?attachments\/\d+\/\d+\/([\w.-]*[\w-])(?:\?[\w?&=-]*)?/.exec(source),
  parse: ([url, name = '']) => ({ type: 'attachment', url, name }),
};

const PLAIN_URL: Rule = {
  starts: 'hs',
  match: (source, state) => {
    const match = state.inline ? /^((?:https?|steam):\/\/[^\s<]+[^<.,:;"'\]\s])/.exec(source) : null;
    if (match) match[0] = match[1] = withoutLooseParenthesis(match[0]);
    return match;
  },
  parse: parseUrl,
};

const TEXT_STYLES = ['text', 'strong', 'em', 'u', 's', 'spoiler', 'inline-code', 'break', 'timestamp', 'unix-time'] as const satisfies readonly MarkdownNode['type'][];
const BLOCKS = new Set<MarkdownNode['type']>(['list', 'heading', 'quote', 'subtext']);

/** True when the words of a link hold nothing but text styles, so no second link or mention can hide in them. */
function isPlain(nodes: readonly MarkdownNode[], allowed: ReadonlySet<MarkdownNode['type']>, state: State): boolean {
  return nodes.every((node) => {
    if (!allowed.has(node.type)) return false;
    if (node.type === 'inline-code') return isPlain(parse(node.content, state), new Set([...allowed, 'emoji']), state);
    return !('content' in node) || typeof node.content === 'string' || isPlain(node.content, allowed, state);
  });
}

export function toPlainText(nodes: readonly MarkdownNode[]): string {
  return nodes
    .map((node) => {
      if (BLOCKS.has(node.type)) return `<${node.type}>`;
      if (node.type === 'emoji') return node.name && node.value.startsWith('https://cdn.discordapp.com/emojis/') ? node.name : node.value;
      if (node.type === 'break') return '\n';
      if ('content' in node) return typeof node.content === 'string' ? node.content : toPlainText(node.content);
      return `<${node.type}>`;
    })
    .join('');
}

// Only normalize the copy used to detect addresses hidden in a label or title.
function normalizeLabel(value: string): string {
  return value
    .replace(/[H\u{4bb}\u{570}\u{13c2}\u{210e}\u{1d421}\u{1d489}\u{1d4bd}\u{1d4f1}\u{1d525}\u{1d559}\u{1d58d}\u{1d5c1}\u{1d5f5}\u{1d629}\u{1d65d}\u{1d691}\u{ff48}]/gu, 'h')
    .replace(/[T\u{1d42d}\u{1d461}\u{1d495}\u{1d4c9}\u{1d4fd}\u{1d531}\u{1d565}\u{1d599}\u{1d5cd}\u{1d601}\u{1d635}\u{1d669}\u{1d69d}]/gu, 't')
    .replace(/[P\u{3c1}\u{3f1}\u{440}\u{2374}\u{2ca3}\u{1d429}\u{1d45d}\u{1d491}\u{1d4c5}\u{1d4f9}\u{1d52d}\u{1d561}\u{1d595}\u{1d5c9}\u{1d5fd}\u{1d631}\u{1d665}\u{1d699}\u{1d6d2}\u{1d6e0}\u{1d70c}\u{1d71a}\u{1d746}\u{1d754}\u{1d780}\u{1d78e}\u{1d7ba}\u{1d7c8}\u{ff50}\u{48f}]/gu, 'p')
    .replace(/[S\u{1bd}\u{455}\u{a731}\u{abaa}\u{10448}\u{118c1}\u{1d42c}\u{1d460}\u{1d494}\u{1d4c8}\u{1d4fc}\u{1d530}\u{1d564}\u{1d598}\u{1d5cc}\u{1d600}\u{1d634}\u{1d668}\u{1d69c}\u{ff53}]/gu, 's')
    .replace(/[\u{2d0}\u{2f8}\u{589}\u{5c3}\u{703}\u{704}\u{16ec}\u{1803}\u{1809}\u{205a}\u{2236}\u{a4fd}\u{a789}\u{fe30}\u{ff1a};\u{37e}]|\u{903}|\u{a83}/gu, ':')
    .replace(/[\u{1735}\u{2041}\u{2044}\u{2215}\u{2571}\u{27cb}\u{29f8}\u{2cc6}\u{2f03}\u{3033}\u{30ce}\u{31d3}\u{4e3f}\u{1d23a}]/gu, '/');
}

const DISCORD_LINK = /\b(?:discord\.(?:gg|new)\/[\w-]+|(?:discord(?:app)?\.com)\/(?:invite|template|channels|events|users|activities|application-directory|discovery\/applications|games|quests|game-servers\/share)\/[\w-]+)/i;

function withinLinkLimits(source: string): boolean {
  if (!source.includes('](')) return false;
  let depth = 0;
  let nestedLength = 0;
  let delimiters = 0;
  for (const char of source) {
    nestedLength = depth >= 2 ? nestedLength + char.length : 0;
    if (nestedLength > 100) return false;
    if (char === ')') delimiters = 0;
    if (char === '[' && ++depth > 10) return false;
    if (char === ']' && depth > 0) depth--;
    if ('[]('.includes(char) && ++delimiters > 200) return false;
  }
  return true;
}

const MASKED_LINK = /^\[((?:\[[^\]]*\]|[^[\]]|\](?=[^[]*\]))*)\]\(\s*<?((?:\([^)]*\)|[^\s\\()]|\\.)*?)>?(?:\s+['"]([\s\S]*?)['"])?\s*\)/;

const LINK: Rule = {
  starts: '[',
  match: (source, state) => (state.maskedLinks && state.inline && withinLinkLimits(source) ? MASKED_LINK.exec(source) : null),
  parse: ([source, label = '', address = '', title = ''], state) => {
    const link = readUrl(address.replace(/\\([^0-9A-Za-z\s])/g, '$1'), address);
    const inLabel: State = { ...state, escapes: false };
    const words = label.replace(INVISIBLE, '');
    const checked = normalizeLabel(words);
    const caption = title.replace(INVISIBLE, '');
    const checkedTitle = normalizeLabel(caption);
    if (!link || [checked, checkedTitle].some((value) => DISCORD_LINK.test(value) || /^@silent(?:\s|$)/.test(value) || /\[.*?\]\(/s.test(value))) return text(source);
    const allowed = new Set<MarkdownNode['type']>([...TEXT_STYLES, ...BLOCKS, ...(state.emojiInLinks ? (['emoji'] as const) : [])]);
    const nodes = parse(checked, inLabel);
    const shown = toPlainText(nodes);
    if (!shown.trim() || DISCORD_LINK.test(shown) || !isPlain(nodes, allowed, inLabel)) return text(source);
    const plain = new Set<MarkdownNode['type']>([...allowed, 'emoji']);
    if (shown !== checked && !isPlain(parse(shown, inLabel), plain, inLabel)) return text(source);
    if (caption && !isPlain(parse(checkedTitle, inLabel), plain, inLabel)) return text(source);
    const rules = state.labelRules ?? (state.singleLine ? INLINE_LABEL_RULES : LABEL_RULES);
    return { type: 'link', url: link.url, title: caption || undefined, content: parse(words, { ...inLabel, previous: '', rules }) };
  },
};

const UNDERSCORE_EM = /^\b_(?<em>(?:__|\\[\s\S]|[^\\_])+?)_\b/;
const EM = /^\*(?=\S)(?<em>(?:\*\*|\\[\s\S]|\s+(?:\\[\s\S]|[^\s*\\]|\*\*)|[^\s*\\])+?)\*(?!\*)/;
const EM_BEFORE_SPACE = /^\*(?=\S)(?<em>(?:\*\*|\\[\s\S]|\s+(?:\\[\s\S]|[^\s*\\]|\*\*)|[^\s*\\])+?) {1,2}\*(?!\*)/;
const STRONG = /^\*\*(?<strong>(?:\\[\s\S]|[^\\])+?)\*\*(?!\*)/;
const UNDERLINE = /^__(?<u>(?:\\[\s\S]|[^\\])+?)__(?!_)/;

/** The longest match wins, and the first of two equally long ones. */
function emphasis(...patterns: readonly RegExp[]): Rule {
  return {
    starts: '*_',
    match: (source, state) => {
      if (!state.inline) return null;
      return patterns.reduce<RegExpExecArray | null>((longest, pattern) => {
        const match = pattern.exec(source);
        return match && match[0].length > (longest?.[0].length ?? 0) ? match : longest;
      }, null);
    },
    parse: ({ groups = {} }, state) => {
      const type = groups.strong ? 'strong' : groups.u ? 'u' : 'em';
      return { type, content: parse(groups[type] ?? '', state) };
    },
  };
}

const EMPHASIS = emphasis(UNDERSCORE_EM, EM, EM_BEFORE_SPACE, STRONG, UNDERLINE);
const STRICT_EMPHASIS = emphasis(UNDERSCORE_EM, EM, STRONG, UNDERLINE);

const STRIKE: Rule = {
  starts: '~',
  match: inline(/^~~([\s\S]+?)~~(?!_)/),
  parse: ([, content = ''], state) => ({ type: 's', content: parse(content, state) }),
};

const INLINE_CODE: Rule = {
  starts: '`',
  match: inline(/^(`+)([\s\S]*?[^`])\1(?!`)/),
  parse: ([, , content = '']) => ({ type: 'inline-code', content: content.replace(/^ (?= *`)|(` *) $/g, '$1') }),
};

/** On a single line, a code block looks like inline code. */
const INLINE_CODE_BLOCK: Rule = { ...INLINE_CODE, match: (source) => CODE_FENCE.exec(source) };

const BREAK: Rule = { starts: ' ', match: (source) => /^ {2,}\n/.exec(source), parse: () => ({ type: 'break' }) };

const UNIX_TIMESTAMP: Rule = {
  starts: '<',
  match: (source) => /^<t:(-?\d{1,17})(?::([tTdDfFsSR]))?>/.exec(source),
  parse: ([source, seconds, format]) => {
    return isTimestamp(Number(seconds)) ? { type: 'unix-time', seconds: Number(seconds), format } : text(source);
  },
};

/** Ours: the words themselves, for a time that never changes. */
const TIMESTAMP: Rule = {
  starts: '<',
  match: (source) => /^<t:(?!-?\d+(?::[^>| ]+)?[>|])([^>|]+)(?:\|([^>]+))?>/.exec(source),
  parse: ([, time = '', date]) => ({ type: 'timestamp', time, date }),
};

const SPOILER: Rule = {
  starts: '|',
  match: (source) => /^\|\|([\s\S]+?)\|\|/.exec(source),
  parse: ([, content = ''], state) => ({ type: 'spoiler', content: parse(content, state) }),
};

const SHRUG: Rule = { starts: '¯', match: (source) => /^(¯\\_\(ツ\)_\/¯)/.exec(source), parse: ([shrug]) => text(shrug) };

const ROUTES: Readonly<Record<string, { name: string; channelType: MentionChannelType }>> = {
  home: { name: 'Server Guide', channelType: 'guide' },
  guide: { name: 'Server Guide', channelType: 'guide' },
  browse: { name: 'Browse Channels', channelType: 'browse' },
  customize: { name: 'Channels & Roles', channelType: 'browse' },
  'linked-roles': { name: 'Linked Roles', channelType: 'linked-roles' },
};

const ROUTE: Rule = {
  starts: '<',
  match: (source) => /^<id:(home|guide|browse|customize|linked-roles)(?::\d+)?>/.exec(source),
  parse: ([source, key = '']) => {
    const route = ROUTES[key];
    return route ? { type: 'mention', mention: 'channel', ...route } : text(source);
  },
};

const GAME: Rule = {
  starts: '<',
  match: (source) => /^<@\$\d+>/.exec(source),
  parse: () => ({ type: 'mention', mention: 'game', name: 'unknown-game', unresolved: true }),
};

// Examples can supply names in place of Discord IDs.
const USER_MENTION: Rule = {
  starts: '<@',
  match: (source) => /^<@(?!\$)(&?)!?([^:>]+)(?::(#[0-9a-fA-F]{6}))?>|^@(everyone|here)/.exec(source),
  parse: ([source, role, name = '', color, everyone], state) => {
    if (everyone) return { type: 'mention', mention: 'everyone', name: everyone };
    if (!/^\d+$/.test(name)) return { type: 'mention', mention: role ? 'role' : 'user', name, color };
    if (role) return text('@unknown-role');
    const placeholder = state.message && /^\d{17,19}$/.test(name);
    return { type: 'mention', mention: 'user', name: placeholder ? 'unknown-user' : source, unresolved: true };
  },
};

const CHANNEL_MENTION: Rule = {
  starts: '<',
  match: (source) => /^<#([^>]+?)(?::(voice|stage|forum|media|thread|post|announcements|locked|(?:text|voice|announcements|forum|media)-nsfw))?>/.exec(source),
  parse: ([, name = '', channelType]) => /^\d+$/.test(name) ? UNKNOWN_CHANNEL : {
    type: 'mention', mention: 'channel', name, channelType: MENTION_CHANNEL_TYPES.find((type) => type === channelType),
  },
};

const COMMAND_MENTION: Rule = {
  starts: '<',
  match: (source) => /^<\/([-_\p{Letter}\p{Number}\p{sc=Deva}\p{sc=Thai}]{1,32}(?: [-_\p{Letter}\p{Number}\p{sc=Deva}\p{sc=Thai}]{1,32}){0,2})(?::(\d+))?>/u.exec(source),
  parse: ([source, name = '', id]) => {
    if (!id && !name.includes(' ')) return text(source);
    // Example commands use a name or a short sample ID. Real commands need a store lookup.
    return { type: 'mention', mention: 'command', name, unresolved: Boolean(id && id.length >= 17) };
  },
};

const SHORTCODE: Rule = {
  starts: ':',
  match: (source) => {
    const match = /^:([^\s:]+?(?:::skin-tone-\d)?):/.exec(source);
    return match?.[1] && emojiValue(match[1]) ? match : null;
  },
  parse: ([, name = '']) => ({ type: 'emoji', name, value: emojiValue(name) ?? '' }),
};

const TEXT: Rule = {
  match: (source) => /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|$)/.exec(source),
  parse: ([content]) => splitEmoji(content),
};

/** In Discord's order. */
const MESSAGE_RULES = [HEADING, SUBTEXT, DISCORD_EMOJI, CUSTOM_EMOJI, CODE_BLOCK, QUOTE, LIST_RULE, NEWLINE, PARAGRAPH, ESCAPE, AUTOLINK, EMAIL, PHONE, CHANNEL_URL, ATTACHMENT, PLAIN_URL, LINK, EMPHASIS, STRIKE, INLINE_CODE, UNIX_TIMESTAMP, TIMESTAMP, BREAK, SPOILER, SHRUG, GAME, ROUTE, USER_MENTION, CHANNEL_MENTION, COMMAND_MENTION, SHORTCODE, TEXT];
const LABEL_RULES = [DISCORD_EMOJI, CUSTOM_EMOJI, STRICT_EMPHASIS, STRIKE, INLINE_CODE, UNIX_TIMESTAMP, TIMESTAMP, BREAK, SPOILER, SHORTCODE, TEXT];
const INLINE_LABEL_RULES = [INLINE_CODE_BLOCK, ...LABEL_RULES.filter((rule) => rule !== BREAK)];
const POLL_RULES = [ESCAPE, STRICT_EMPHASIS, STRIKE, INLINE_CODE, UNIX_TIMESTAMP, TIMESTAMP, SHRUG, TEXT];

const without = (rules: readonly Rule[], ...left: readonly Rule[]) => rules.filter((rule) => !left.includes(rule));

const TOPIC_RULES = without(MESSAGE_RULES, INLINE_CODE, CODE_BLOCK, BREAK, QUOTE, SUBTEXT);
const TITLE_RULES = without(MESSAGE_RULES, SUBTEXT, CODE_BLOCK, BREAK, ATTACHMENT, GAME, USER_MENTION);
const SINGLE_LINE_RULES = without(MESSAGE_RULES, CODE_BLOCK, QUOTE, BREAK).flatMap((rule) => (rule === INLINE_CODE ? [INLINE_CODE_BLOCK, INLINE_CODE] : [rule]));

const PLACES: Readonly<Record<MarkdownType, Place>> = {
  bio: { rules: without(MESSAGE_RULES, CODE_BLOCK, BREAK, ATTACHMENT, USER_MENTION, PARAGRAPH, NEWLINE) },
  topic: { rules: TOPIC_RULES, maskedLinks: true, labelRules: without(LABEL_RULES, INLINE_CODE, BREAK) },
  'voice-status': { rules: without(TOPIC_RULES, AUTOLINK, PLAIN_URL, ATTACHMENT, USER_MENTION, CHANNEL_MENTION, CHANNEL_URL, GAME) },
  preview: { message: true, rules: SINGLE_LINE_RULES, singleLine: true },
  event: { rules: without(MESSAGE_RULES, CODE_BLOCK, QUOTE, BREAK, GAME), headings: true, lists: true, maskedLinks: true },
  message: { message: true, rules: MESSAGE_RULES, headings: true, lists: true, maskedLinks: true },
  automod: { rules: without(MESSAGE_RULES, PLAIN_URL, LINK, GAME) },
  'app-message': { message: true, rules: MESSAGE_RULES, headings: true, lists: true, maskedLinks: true, emojiInLinks: true },
  'text-display': { rules: MESSAGE_RULES, headings: true, lists: true, maskedLinks: true },
  embed: { rules: MESSAGE_RULES, headings: true, lists: true, maskedLinks: true, emojiInLinks: true },
  'embed-title': { rules: TITLE_RULES },
  'embed-title-link': { rules: without(TITLE_RULES, AUTOLINK, EMAIL, PHONE, CHANNEL_URL, PLAIN_URL, LINK) },
  'embed-field': { rules: MESSAGE_RULES, lists: true, maskedLinks: true, emojiInLinks: true },
  poll: { rules: POLL_RULES },
  reply: { message: true, rules: SINGLE_LINE_RULES, headings: true, lists: true, maskedLinks: true, singleLine: true },
  'thread-preview': { message: true, rules: SINGLE_LINE_RULES, maskedLinks: true, singleLine: true },
};

function tidy(nodes: readonly MarkdownNode[], isSingleLine: boolean, parent?: MarkdownNode['type']): MarkdownNode[] {
  const tidied: MarkdownNode[] = [];
  for (const node of nodes.flatMap((child) => tidyNode(child, isSingleLine, parent))) {
    const last = tidied.at(-1);
    if (node.type === 'text' && last?.type === 'text') tidied[tidied.length - 1] = text(last.content + node.content);
    else tidied.push(node);
  }
  return tidied;
}

function tidyNode(node: MarkdownNode, isSingleLine: boolean, parent: MarkdownNode['type'] | undefined): readonly MarkdownNode[] {
  switch (node.type) {
    case 'text':
    case 'inline-code':
      return [isSingleLine ? { ...node, content: node.content.replaceAll('\n', ' ') } : node];
    case 'list':
      return [{ ...node, items: node.items.map((item) => tidy(item, false)) }];
    case 'heading':
    case 'link':
      return [{ ...node, content: tidy(node.content, false, node.type) }];
    case 'strong':
    case 'em':
    case 'u':
    case 's':
    case 'spoiler':
    case 'quote':
    case 'subtext':
    case 'paragraph': {
      const content = tidy(node.content, isSingleLine && !BLOCKS.has(node.type), node.type);
      return node.type === parent ? content : [{ ...node, content }];
    }
    default:
      return [node];
  }
}

export function parseMarkdown(source: string, type: MarkdownType): readonly MarkdownNode[] {
  const place = PLACES[type];
  const clean = source.replace(/\r\n?/g, '\n').replaceAll('\f', '').replaceAll('\t', '    ');
  const nodes = tidy(parse(clean, { ...place, previous: '', inline: true, escapes: true, subtext: true, inQuote: false, listLevel: 0 }), place.singleLine ?? false);
  const limited = limitFormatting(nodes);
  if (!place.message) return limited;
  if (limited !== nodes) return [text(source)];
  const visible = nodes.filter((node) => node.type !== 'link' || !/^https?:\/\/(?:(?:ptb|canary)\.)?discord(?:app)?\.com\/game-servers\/share\/[\w-]+(?:[?#]|$)/.test(node.url));
  return type === 'preview' ? visible.map(previewNode) : visible;
}

// Discord counts formatting across the whole message, including nested lists.
function limitFormatting(nodes: readonly MarkdownNode[]): readonly MarkdownNode[] {
  let count = 0;
  function limit(items: readonly MarkdownNode[]): readonly MarkdownNode[] {
    for (const [index, node] of items.entries()) {
      if (node.type === 'text') continue;
      if (++count >= 200) return items.slice(0, index);
      if (node.type === 'list') {
        const children = node.items.map(limit);
        if (count >= 200) return [...items.slice(0, index), { ...node, items: children }];
      } else if ('content' in node && node.type !== 'inline-code' && node.type !== 'code-block') {
        const content = limit(node.content);
        if (content !== node.content) return [...items.slice(0, index), { ...node, content }];
      }
    }
    return items;
  }
  return limit(nodes);
}

// Previews keep the address visible without nesting a second link in the row.
function previewNode(node: MarkdownNode): MarkdownNode {
  if (node.type === 'link') return text(toPlainText(node.content));
  if (node.type === 'emoji') return { type: 'emoji', value: node.value };
  if (node.type === 'strong' || node.type === 'em' || node.type === 'u' || node.type === 's' || node.type === 'spoiler' || node.type === 'subtext') return { ...node, content: node.content.map(previewNode) };
  return node;
}
