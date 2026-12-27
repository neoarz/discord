import { type QuestCardProps } from '../quest-card/index.js';
export interface QuestEmbedProps extends Omit<QuestCardProps, 'actions' | 'badges' | 'error' | 'expired' | 'hint' | 'progressing' | 'onPlay'> {
    /** You cannot accept quests for a while. The buttons are then "Temporarily Unavailable" and "Why?". */
    blocked?: boolean;
    /** The day it ended, such as "1/8". It takes the place of the main button, and hides `endsAt`. */
    endedAt?: string;
    /** Called by the button "Learn More". */
    onLearnMore?: () => void;
}
export declare function QuestEmbed({ state, buttonLabel, endsAt, blocked, endedAt, linkLabel, onLinkClick, loading, onClick, onLearnMore, className, ...props }: QuestEmbedProps): import("react").JSX.Element;
declare const REASONS: {
    readonly region: "You're not eligible for this quest. Check out the Quests tab at the top of the Direct Messages list for available Quests!";
    readonly private: "This quest cannot be shared. Check out the Quests tab at the top of the Direct Messages list for available Quests!";
    readonly mobile: "It's only available on mobile devices! You can find mobile quests in the settings of your iOS / Android Discord app";
    readonly unknown: "Something went wrong here. Try refreshing your client, or check out the Quests tab at the top of the Direct Messages list for available Quests!";
};
export interface QuestEmbedUnavailableProps {
    /** Why you cannot see the quest. It sets the text. */
    reason?: keyof typeof REASONS;
    /** More classes for the box around the card. */
    className?: string;
    /** Called by the button "View Quests". */
    onClick?: () => void;
}
export declare function QuestEmbedUnavailable({ reason, className, onClick }: QuestEmbedUnavailableProps): import("react").JSX.Element;
export {};
