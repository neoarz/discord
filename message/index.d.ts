import { type ComponentProps, type ReactNode } from 'react';
import { type User } from '../avatar/index.js';
import { type MessageContext, type MessagePart } from './message-context.js';
export { MESSAGE_ATTACHMENTS, messageDirection } from './message-context.js';
export type { MessageCommandContext, MessageCommandOption, MessageContext, MessagePart, MessageReplyContext } from './message-context.js';
export { MessageLinkedRoleBadge, MessageNewMemberBadge, type MessageLinkedRoleBadgeProps, type MessageNewMemberBadgeProps } from './message-badges.js';
export { MessageForward, type MessageForwardProps } from './message-forward.js';
export { MessagePublishHint, type MessagePublishHintProps } from './message-publish.js';
export { MessageGroup, type MessageGroupProps } from './message-group.js';
export interface MessageProps extends Omit<ComponentProps<'article'>, 'content'> {
    /** Who wrote it: the picture with its `decoration`, and the name in its `color` or `nameStyle`. Leave it out to continue the message above. */
    user?: User;
    /** A UserProfilePopout that opens beside the picture or name when you click it. Needs a `user`. */
    profile?: ReactNode;
    /** Drawn after the name and before the app tag: a ServerTag, a MessageNewMemberBadge, a MessageLinkedRoleBadge, or several of them. Needs a `user`. */
    userTag?: ReactNode;
    /** URL of the role icon after the name, before any badges. */
    roleIcon?: string;
    /** Keeps the name in the normal color and draws the color as a dot before it, one of the ways Discord can show role colors. */
    roleDot?: boolean;
    /** Dims the picture and puts a red clock before the name, as moderators see it for a member in timeout. Needs a `user`. */
    timedOut?: boolean;
    /** The time as you want it written, such as `11:31 AM`. Without a `user` it stands at the left, and only while you point at the message. */
    time?: string;
    /** The full date, shown in a tooltip when you point at the time. */
    fullTime?: string;
    /** The denser layout from the settings of Discord: the time, the name and the text in one line. Every message needs a `user` then. */
    compact?: boolean;
    /** Draws the picture before the name of a `compact` message. Discord hides it unless you turn it on. */
    compactAvatar?: boolean;
    /** Hides the time of a `compact` message until you point at it, because the message above is from the same person. */
    continued?: boolean;
    /** The text, in Discord Markdown. Up to 30 emoji without other text are drawn large, unless `mediaTime` is set. */
    content?: string;
    /** A moment in the video this message answers, such as `0:15`. It stands before the text as a blue `@0:15`. */
    mediaTime?: string;
    /** A MessageEditor. It is drawn in place of `content`. */
    editor?: ReactNode;
    /** The line above the message: the message it answers, or the slash command it came from. */
    context?: MessageContext;
    /** Colors the background and the left edge, for the reason you choose. */
    highlight?: 'ephemeral' | 'mention' | 'reply' | 'jump' | 'automod' | 'nitro';
    /** Why Discord shows an ephemeral message only to you, as a second line in the note below it. Needs `highlight="ephemeral"`. */
    ephemeralReason?: string;
    /** Adds the Dismiss link to the note below an ephemeral message. */
    dismissible?: boolean;
    /** Called by the Dismiss link. The message does not hide itself, so remove it then. */
    onDismiss?: () => void;
    /** `sending` fades the text, `failed` makes it red. `unsupported` is a message of a kind this version of Discord does not know, with a sentence in place of `content`. */
    state?: 'sending' | 'failed' | 'unsupported';
    /** What became of a command that this app got: it still waits, or there is no answer. Drawn in place of `content`. */
    interaction?: keyof typeof INTERACTIONS;
    /** Adds `(edited)` after the text. Pass the full date in place of `true` to show it in a tooltip. */
    edited?: boolean | string;
    /** Puts a bell after the time, for a message sent with `@silent`. Needs a `user`. */
    muted?: boolean;
    /** A MessageActions bar over the top right corner, shown while you point at the message. Hidden while editing, while `state` is `sending`, or on an ephemeral message unless it failed. */
    actions?: ReactNode;
    /** Some of the roles you mentioned were not added to the thread, which is written in red below the content. */
    rolesNotAdded?: boolean;
    /** Called when something in the message is clicked that opens or jumps to something: the author, the message it answers, the command it came from. It gets the name of that part. */
    onPartClick?: (part: MessagePart) => void;
    /** Draws it as if the pointer is over it, so the `actions` are visible. */
    hovered?: boolean;
}
declare const INTERACTIONS: {
    readonly sending: "Sending command...";
    readonly thinking: "{name} is thinking...";
    readonly 'timed-out': "The application did not respond";
    readonly failed: "This interaction failed";
};
export declare function Message({ user, profile, userTag, roleIcon, roleDot, timedOut, time, fullTime, compact, compactAvatar, continued, content: givenContent, mediaTime, editor, context, highlight, ephemeralReason, dismissible, onDismiss, state, interaction, edited, muted, rolesNotAdded, actions, onPartClick, hovered, onMouseEnter, onMouseLeave, className, children, ...props }: MessageProps): import("react").JSX.Element;
