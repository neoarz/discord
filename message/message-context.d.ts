import type { KeyboardEvent, ReactNode } from 'react';
import type { User } from '../avatar/index.js';
export declare function messageDirection(text: string): false | "text-left [unicode-bidi:plaintext]";
export declare const MESSAGE_ATTACHMENTS: {
    readonly image: {
        readonly icon: "image";
        readonly width: 20;
        readonly placeholder: "Click to see attachment";
    };
    readonly sticker: {
        readonly icon: "sticker-small";
        readonly width: 20;
        readonly placeholder: "Click to see sticker";
    };
    readonly command: {
        readonly icon: "slash-box";
        readonly width: 20;
        readonly placeholder: "Click to see command";
    };
    readonly message: {
        readonly icon: undefined;
        readonly width: 0;
        readonly placeholder: "Click to see message";
    };
    readonly 'voice-message': {
        readonly icon: "microphone";
        readonly width: 15.8;
        readonly placeholder: "Click to see voice message";
    };
};
declare const SYSTEM_ICONS: {
    readonly join: import("react").JSX.Element;
    readonly subscription: import("react").JSX.Element;
    readonly poll: import("react").JSX.Element;
};
declare const PLACEHOLDERS: {
    readonly blocked: "Blocked message";
    readonly ignored: "Ignored message";
    readonly deleted: "Original message was deleted";
    readonly unavailable: "Message could not be loaded";
};
export interface MessageReplyContext {
    /** `reply` for the message this one answers, `command` for the slash command it came from. */
    readonly type: 'reply';
    /** The person before the text. In a reply, leave it out when the message was deleted or could not be loaded. */
    readonly user?: User;
    /** A UserProfilePopout that opens beside the picture or name of that person when you click it. */
    readonly profile?: ReactNode;
    /** The ServerTag after the name. */
    readonly userTag?: ReactNode;
    /** The text of that message, in Discord Markdown, cut off after one line. Leave it out when the message has only an attachment. */
    readonly text?: string;
    /** The icon after the text. Without `text` it also chooses the words, such as `Click to see sticker`. `message` has words but no icon, for a message made of App Components. `true` is the same as `image`. */
    readonly attachment?: boolean | keyof typeof MESSAGE_ATTACHMENTS;
    /** The answered message is one Discord wrote itself. This icon takes the place of the person, so put the name in `text`. */
    readonly system?: keyof typeof SYSTEM_ICONS;
    /** Puts an arrow before the text, for a reply to a forwarded message. */
    readonly forwarded?: boolean;
    /** The moment in a video this message answers. It is drawn in place of `text` and `state`. */
    readonly media?: {
        /** The name of the video or clip, in bold. */
        readonly title: string;
        /** The moment, such as `0:15`. It is written as a blue `@0:15`. */
        readonly time: string;
        /** Puts the icon of a clip before the title. Leave it out for a normal video. */
        readonly type?: 'clip';
    };
    /** Writes the name with `@`, because the reply notified that person. */
    readonly mention?: boolean;
    /** Why the text cannot be read. A sentence such as `Original message was deleted` takes its place. */
    readonly state?: keyof typeof PLACEHOLDERS;
}
export interface MessageCommandOption {
    /** The name of the option, such as `when`. */
    readonly name: string;
    /** What was filled in. */
    readonly value: string;
}
export interface MessageCommandContext {
    /** `command` for the slash command the message came from, `reply` for a message it answers. */
    readonly type: 'command';
    /** Who used the command. */
    readonly user: User;
    /** A UserProfilePopout that opens beside the picture or name of that person when you click it. */
    readonly profile?: ReactNode;
    /** The ServerTag after the name. */
    readonly userTag?: ReactNode;
    /** The name of the command, without the slash. Leave it out to write that they started an activity. */
    readonly command?: string;
    /** What was filled in, in the popout that a click on the command opens. */
    readonly options?: readonly MessageCommandOption[];
    /** The person or the message the command was used on, for commands from the Apps menu of a right click. */
    readonly target?: User | MessageReplyContext;
    /** Shows an icon in place of the picture, because you blocked or ignored this person. The name stays. */
    readonly blocked?: boolean;
}
export type MessageContext = MessageReplyContext | MessageCommandContext;
/** What was clicked in a message. `author` is the picture or the name. The ones with `reply` and `command` are in the line above it, and `media-time` is the blue moment of a video. */
export type MessagePart = 'author' | 'reply' | 'reply-author' | 'command' | 'command-user' | 'command-target' | 'activity' | 'media-time';
export type PressPart = (part: MessagePart) => void;
export declare function pressable(onPress: () => void): {
    readonly role: "button";
    readonly tabIndex: 0;
    readonly onClick: () => void;
    readonly onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};
export declare function ProfileTrigger({ profile, children }: {
    profile: ReactNode;
    children: ReactNode;
}): string | number | bigint | boolean | import("react").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
/** Discord leaves the same room for every time of a kind, so that the names line up. */
export declare function compactTimeWidth(time: string): number;
/** Of a compact message, `compactTime` is the time. The line starts after the room for it. */
export declare function MessageContextLine({ context, compactTime, onPress }: {
    context: MessageContext;
    compactTime?: string;
    onPress: PressPart;
}): import("react").JSX.Element;
export {};
