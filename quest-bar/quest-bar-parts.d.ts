import type { ReactNode } from 'react';
export interface QuestBarPlatformsProps {
    /** Called by the two buttons, with the platform. */
    onSelect?: (platform: 'desktop' | 'console') => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function QuestBarPlatforms({ onSelect, className }: QuestBarPlatformsProps): import("react").JSX.Element;
export interface QuestBarNoticeProps {
    /** The first line, such as "Switch to Desktop". */
    title: string;
    /** The text under it. */
    children: ReactNode;
    /** Classes for the box. */
    className?: string;
}
export declare function QuestBarNotice({ title, children, className }: QuestBarNoticeProps): import("react").JSX.Element;
export interface QuestBarStep {
    /** What to do. Give every step a different text. */
    readonly label: string;
    /** Fills the circle of the step with a check. The first step without it is the current one, and brighter. */
    readonly done?: boolean;
    /** The text of a link under the step, such as "Show Connections". */
    readonly linkLabel?: string;
    /** Called by the link. */
    readonly onLinkClick?: () => void;
}
export interface QuestBarStepsProps {
    /** The steps, in the order they are done. */
    steps: readonly QuestBarStep[];
    /** The heading over the steps. */
    title?: string;
    /** Goes under the steps, such as a QuestBarLaunchCheck. */
    children?: ReactNode;
    /** Classes for the box. */
    className?: string;
}
export declare function QuestBarSteps({ steps, title, children, className }: QuestBarStepsProps): import("react").JSX.Element;
export interface QuestBarLaunchCheckProps {
    /** The game to start. Leave it out for a quest that takes any of several games. */
    gameName?: string;
    /** Why the game was not found. The heading then says so, with a red icon. */
    error?: ReactNode;
    /** Opens the console setup guide linked below the error. */
    onConfigure?: () => void;
    /** Discord is looking for the game: the arrows turn and the text is dimmed. */
    loading?: boolean;
    /** Called by the round arrows. */
    onCheck?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function QuestBarLaunchCheck({ gameName, error, onConfigure, loading, onCheck, className }: QuestBarLaunchCheckProps): import("react").JSX.Element;
