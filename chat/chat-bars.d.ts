export declare const HARD_SHADOW = "shadow-[0_1px_0_#00000033,0_1.5px_0_#0000000a,0_2px_0_#0000000a] dc-light:shadow-[0_1px_0_#0000001f,0_1.5px_0_#0000000a,0_2px_0_#0000000a]";
export interface ChatUnreadBarProps {
    /** How many new messages there are. */
    messageCount: number;
    /** Writes the count as `50+`, for when Discord did not load all of them. */
    estimated?: boolean;
    /** When the first new message was sent, such as `8:12 PM on December 24, 2026`. */
    since: string;
    /** Called by the text, which goes to the first new message. */
    onJump?: () => void;
    /** Called by the Mark As Read button. */
    onRead?: () => void;
}
export declare function ChatUnreadBar({ messageCount, estimated, since, onJump, onRead }: ChatUnreadBarProps): import("react").JSX.Element;
declare const BARS: {
    readonly older: {
        readonly text: "You're Viewing Older Messages";
        readonly action: "Jump To Present";
    };
    readonly reply: {
        readonly text: "You Are Viewing a Reply.";
        readonly action: "Jump To Original Message";
    };
    readonly error: {
        readonly text: "Messages Failed To Load";
        readonly action: "Try Again";
    };
};
export interface ChatBarProps {
    /** What the bar says. `older` jumps to the present, `reply` to the original message, and the red `error` tries again. */
    type?: keyof typeof BARS;
    /** Shows moving dots in place of the button. */
    loading?: boolean;
    /** Called by a click anywhere on the bar. */
    onAction?: () => void;
    /** Classes for the bar. */
    className?: string;
}
export declare function ChatBar({ type, loading, onAction, className }: ChatBarProps): import("react").JSX.Element;
export {};
