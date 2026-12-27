import { type ReactNode } from 'react';
export { QuestBarLaunchCheck, QuestBarNotice, QuestBarPlatforms, QuestBarSteps, type QuestBarLaunchCheckProps, type QuestBarNoticeProps, type QuestBarPlatformsProps, type QuestBarStep, type QuestBarStepsProps } from './quest-bar-parts.js';
export type QuestBarAction = 'menu' | 'promoted' | 'game' | 'reward' | 'bonus';
export interface QuestBarProps {
    /** The name of the quest, without the word Quest. */
    name: string;
    /** The logo of the game over the picture, as text or a picture. */
    logo: ReactNode;
    /** The URL of the picture behind the bar, while `state` is `available`. */
    image: string;
    /** The URL of a picture of the reward, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
    rewardImage?: string;
    /** How many times more Orbs you get, such as 1.2. Draws a pill after the description while `state` is `available`. */
    bonus?: number;
    /** You have Nitro. The pill for `bonus` then says "1.2x" in place of "Unlock 1.2x", and the bar glows. */
    nitro?: boolean;
    /** You get the bonus through Xbox Game Pass. The pill is blue and has no Nitro icon. */
    xboxGamePass?: boolean;
    /** What to do, shown once the bar is open. */
    description: string;
    /** How far you are. `accepted` draws your progress, and `completed` a button to claim the reward. */
    state?: 'available' | 'accepted' | 'completed';
    /** How much is done, from 0 to 100. Only used while `state` is `accepted`. */
    progress?: number;
    /** The game is adding progress right now. */
    progressing?: boolean;
    /** For a quest inside a game, whether the player has linked a Discord account. Leave it out for other quests. */
    connected?: boolean;
    /** Shows a spinner while you accept the quest or claim the reward. */
    loading?: boolean;
    /** The platform choice or console instructions. Sets the heading before progress starts. */
    step?: 'select-platform' | 'console';
    /** The last day to do it, such as "1/8/27". Shown once the quest is accepted. */
    availableUntil?: string;
    /** The last day to get the reward, shown while `state` is `completed`. */
    claimBy?: string;
    /** The text of the button, such as "Watch 30s". An accepted quest has no button without it, and a completed one always says "Claim Reward". */
    buttonLabel?: string;
    /** The URL of the first picture of a video to watch. Shown with a play button while an accepted quest is open. */
    videoPreview?: string;
    /** Draws the bar open, and keeps it open when the pointer leaves. */
    defaultExpanded?: boolean;
    /** More parts for an accepted quest while it is open: QuestBarPlatforms, QuestBarSteps or QuestBarNotice. */
    children?: ReactNode;
    /** Called by the button and by the video. */
    onClick?: () => void;
    /** Called by the button that goes back to the choice of a platform. It is there only when this is set, on an open accepted quest. */
    onBack?: () => void;
    /** Called by the three dots (`menu`), the word "Promoted", the logo (`game`), the picture of the reward and the pill for `bonus`. */
    onAction?: (action: QuestBarAction) => void;
    /** Classes for the bar. */
    className?: string;
}
export declare function QuestBar({ defaultExpanded, className, ...props }: QuestBarProps): import("react").JSX.Element;
export interface QuestBarActivityProps {
    /** The URL of the picture of the game. */
    iconUrl: string;
    /** The name of the game for the profile button. */
    gameName?: string;
    /** Opens the game profile from its picture when you also set `gameName`. */
    onGameClick?: () => void;
    /** What you get, such as "700 Orbs". */
    reward: string;
    /** Draws the orb icon before the reward. */
    orbs?: boolean;
    /** What to do, under the reward. */
    description: string;
    /** The text of the main button. */
    buttonLabel?: string;
    /** Shows a spinner while you accept the quest. */
    loading?: boolean;
    /** The tooltip of a square button for the site of the game, such as "Get the Game". Without it there is no such button. */
    linkLabel?: string;
    /** Called by the button that `linkLabel` adds. */
    onLinkClick?: () => void;
    /** Called by the main button. */
    onClick?: () => void;
    /** Classes for the box. */
    className?: string;
}
export declare function QuestBarActivity({ iconUrl, gameName, onGameClick, reward, orbs, description, buttonLabel, loading, linkLabel, onLinkClick, onClick, className }: QuestBarActivityProps): import("react").JSX.Element;
