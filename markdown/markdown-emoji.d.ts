import type { MarkdownNode } from './markdown-parser.js';
export declare function emojiValue(name: string): string | undefined;
export declare function splitEmoji(content: string): MarkdownNode[];
