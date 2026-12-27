export interface QuestRewardBonusProps {
    /** How many times more Orbs you get, such as 1.2. */
    value: number;
    /** You have Nitro, so the text is "1.2x" in place of "Unlock 1.2x". */
    nitro?: boolean;
    /** You get the bonus through Xbox Game Pass. The pill is blue and has no Nitro icon. */
    xboxGamePass?: boolean;
    /** More classes for the pill. */
    className?: string;
    /** Called by a click on it. */
    onClick?: () => void;
}
export declare function QuestRewardBonus({ value, nitro, xboxGamePass, className, onClick }: QuestRewardBonusProps): import("react").JSX.Element;
export interface QuestRewardGlowProps {
    /** More classes for the light. */
    className?: string;
}
export declare function QuestRewardGlow({ className }: QuestRewardGlowProps): import("react").JSX.Element;
