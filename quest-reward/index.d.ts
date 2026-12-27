import { type ReactNode } from 'react';
export { QuestRewardBonus, QuestRewardGlow, type QuestRewardBonusProps, type QuestRewardGlowProps } from './quest-reward-bonus.js';
export interface QuestRewardProps {
    /** The URL of the picture, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
    image?: string;
    /** The side of the square in pixels, or `100%` to fill a QuestProgress. */
    size?: number | '100%';
    /** What you see while you point at it: the words "Learn More", or an information icon. It also draws a thin line inside the edge. */
    learnMore?: 'text' | 'icon';
    /** Draws it as if the pointer is over it, for screenshots. It needs `learnMore`. */
    hovered?: boolean;
    /** More classes for the box around the picture. */
    className?: string;
    /** Makes the picture a button, and is called by a click on it. */
    onClick?: () => void;
}
export declare function QuestReward({ image, size, learnMore, hovered, className, onClick }: QuestRewardProps): import("react").JSX.Element;
export interface QuestRewardCardProps {
    /** The name of the quest, without the word Quest. */
    name: string;
    /** What you got, such as "700 Orbs". */
    reward: string;
    /** The day you got it, such as "12/20". */
    claimedAt: string;
    /** The URL of a picture of the reward, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
    image?: string;
    /** The logo of the game over the picture, as text or a picture. */
    logo?: ReactNode;
    /** An Avatar that wears the decoration you got. The picture behind it is blurred. */
    avatar?: ReactNode;
    /** Draws it as if the pointer is over it, with its text shown, for screenshots. */
    hovered?: boolean;
    /** Classes for the card. */
    className?: string;
}
export declare function QuestRewardCard({ name, reward, claimedAt, image, logo, avatar, hovered, className }: QuestRewardCardProps): import("react").JSX.Element;
