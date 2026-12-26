import type { ReactNode } from 'react';
export interface MessageForwardProps {
    /** The forwarded text, in Discord Markdown. */
    content?: string;
    /** The line at the bottom that leads to the original message. */
    source?: {
        /** The server or channel the message came from. */
        readonly name: string;
        /** A small picture of the server before the name. */
        readonly iconUrl?: string;
        /** When the original was sent, such as `11:02 AM`. */
        readonly time: string;
    };
    /** Called by that line. */
    onSourceClick?: () => void;
    /** The forwarded embeds, attachments and pictures, below the text. */
    children?: ReactNode;
}
/** A forwarded message. It is the content of a Message. */
export declare function MessageForward({ content, source, onSourceClick, children }: MessageForwardProps): import("react").JSX.Element;
