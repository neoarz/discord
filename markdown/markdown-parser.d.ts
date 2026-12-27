import { type MentionChannelType, type MentionProps } from '../mention/index.js';
export type MarkdownType = 'message' | 'automod' | 'app-message' | 'text-display' | 'embed' | 'embed-title' | 'embed-title-link' | 'embed-field' | 'poll' | 'reply' | 'thread-preview' | 'preview' | 'event' | 'bio' | 'topic' | 'voice-status';
export type MarkdownNode = {
    readonly type: 'text';
    readonly content: string;
} | {
    readonly type: 'inline-code';
    readonly content: string;
} | {
    readonly type: 'strong' | 'em' | 'u' | 's' | 'spoiler' | 'quote' | 'subtext' | 'paragraph';
    readonly content: readonly MarkdownNode[];
} | {
    readonly type: 'heading';
    readonly level: number;
    readonly content: readonly MarkdownNode[];
} | {
    readonly type: 'list'; /** Number of the first item. Leave out for bullets. */
    readonly start?: number;
    readonly items: readonly (readonly MarkdownNode[])[];
} | {
    readonly type: 'link';
    readonly url: string;
    readonly title?: string;
    readonly content: readonly MarkdownNode[];
} | {
    readonly type: 'code-block';
    readonly language: string;
    readonly content: string;
} | {
    readonly type: 'mention';
    readonly mention: NonNullable<MentionProps['type']>;
    readonly unresolved?: boolean;
    readonly name: string;
    readonly color?: string;
    readonly channelType?: MentionChannelType;
} | {
    readonly type: 'attachment';
    readonly url: string;
    readonly name: string;
} | {
    readonly type: 'timestamp';
    readonly time: string;
    readonly date?: string;
} | {
    readonly type: 'unix-time';
    readonly seconds: number;
    readonly format?: string;
} | {
    readonly type: 'emoji';
    readonly value: string;
    readonly name?: string;
} | {
    readonly type: 'break' | 'newline';
};
export declare function toPlainText(nodes: readonly MarkdownNode[]): string;
export declare function parseMarkdown(source: string, type: MarkdownType): readonly MarkdownNode[];
