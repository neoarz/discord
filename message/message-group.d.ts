import { type ReactNode } from 'react';
declare const TYPES: {
    readonly blocked: {
        readonly icon: "deny";
        readonly text: (count: number) => string;
    };
    readonly ignored: {
        readonly icon: "eye-slash";
        readonly text: (count: number) => string;
    };
    readonly spam: {
        readonly icon: "x-small";
        readonly text: (count: number) => string;
    };
    readonly unlinked: {
        readonly icon: "game-controller";
        readonly text: (count: number, names: readonly string[], onUserClick?: (name: string) => void) => import("react").JSX.Element;
    };
    readonly suspended: {
        readonly icon: "chat-x";
        readonly text: (count: number) => string;
    };
};
export interface MessageGroupProps {
    /** Why the messages are hidden. It sets the icon and the sentence. A `suspended` group has no link and never shows its messages. */
    type?: keyof typeof TYPES;
    /** Uses the narrow gutter of compact messages. */
    compact?: boolean;
    /** The number in the sentence. It is not counted from `children`. */
    messageCount: number;
    /** Who wrote them, for `unlinked`: people who play a game, but have no Discord account linked to it. */
    userNames?: readonly string[];
    /** Called with the name you click in an `unlinked` group. */
    onUserClick?: (name: string) => void;
    /** Starts with the messages hidden. After that the Show and Hide link decides. */
    defaultCollapsed?: boolean;
    /** The hidden messages, each a Message. */
    children?: ReactNode;
}
export declare function MessageGroup({ type, compact, messageCount, userNames, onUserClick, defaultCollapsed, children }: MessageGroupProps): import("react").JSX.Element;
export {};
