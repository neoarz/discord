import { type ReactNode } from 'react';
import type { User } from '../avatar/index.js';
export interface SystemMessageAutomodLineProps {
    /** Hides the AutoMod picture and uses the compact gutter. */
    compact?: boolean;
    /** The words after the AutoMod name, such as `safety alert!`. */
    title?: ReactNode;
    /** The time after the title, such as `11:20 AM`. */
    time?: string;
    /** The content of a line without a stopped message: text, or a SystemMessageAlertCard. */
    children?: ReactNode;
    /** The message AutoMod stopped, in a card with links below it. */
    message?: {
        /** Who tried to send it. */
        readonly user: User;
        /** The text, in Discord Markdown. */
        readonly content: string;
        /** The word that broke the rule, which gets a yellow background. */
        readonly keyword?: string;
    };
    /** Small parts under the stopped message with dots between them, such as `Rule: Block Spam`. Needs a `message`. */
    details?: readonly string[];
    /** Why a moderator decided, in a gray box under the details. Needs a `message`. */
    decision?: string;
    /** The words of the links under the message. One named `Actions` has a shield. Needs a `message`. */
    actions?: readonly string[];
    /** What moderators did already, as icons at the end of the links. Each type can be in the list once. Needs a `message`. */
    completed?: readonly SystemMessageAutomodResult[];
    /** Makes the stopped message lighter, as while its menu is open. Needs a `message`. */
    selected?: boolean;
    /** Makes a click on the stopped message jump to the original. */
    onJump?: () => void;
    /** Called when you click a link under the message, with its words. Needs a `message`. */
    onAction?: (action: string) => void;
}
declare const RESULTS: {
    readonly delete: {
        readonly icon: "trash";
        readonly className: "text-dc-text-muted";
    };
    readonly completed: {
        readonly icon: "checkmark-large";
        readonly className: "text-dc-text-feedback-positive";
    };
    readonly feedback: {
        readonly icon: "flag";
        readonly className: "text-dc-text-muted";
    };
};
export interface SystemMessageAutomodResult {
    /** The icon: a trash can, a green check or a flag. */
    readonly type: keyof typeof RESULTS;
    /** The tooltip of the icon, such as `neo deleted message 2 minutes ago`. */
    readonly label: string;
}
export declare function SystemMessageAutomodLine({ compact, title, time, children, message, ...stopped }: SystemMessageAutomodLineProps): import("react").JSX.Element;
declare const ALERTS: {
    readonly raid: {
        readonly icon: "circle-error";
        readonly className: "text-dc-text-feedback-critical";
    };
    readonly danger: {
        readonly icon: "chat-warning";
        readonly className: "text-dc-text-feedback-critical";
    };
    readonly success: {
        readonly icon: "settings-info";
        readonly className: "text-dc-text-feedback-positive";
    };
    readonly info: {
        readonly icon: "circle-error";
        readonly className: "text-dc-text";
    };
};
export interface SystemMessageAlertCardProps {
    /** The first line, in the color of the `variant`. */
    title: string;
    /** `raid` marks unusual DM or mention activity. `danger` is red, `success` is green and `info` has the color of normal text. Each has its own icon. */
    variant?: keyof typeof ALERTS;
    /** The small line under the title, with dots between the parts. A part can be a SystemMessageEnabledBy. */
    details?: readonly ReactNode[];
    /** The words of the links at the bottom. One named `Actions` has a shield. */
    actions?: readonly string[];
    /** Called when you click a link at the bottom, with its words. */
    onAction?: (action: string) => void;
    /** The text that explains the alert. */
    children: ReactNode;
}
export declare function SystemMessageAlertCard({ title, variant, details, actions, onAction, children }: SystemMessageAlertCardProps): import("react").JSX.Element;
export interface SystemMessageEnabledByProps {
    /** Who turned the alerts on, with a small picture and the role color. */
    user: User;
    /** Called when you click their name. */
    onClick?: () => void;
}
export declare function SystemMessageEnabledBy({ user, onClick }: SystemMessageEnabledByProps): import("react").JSX.Element;
export {};
