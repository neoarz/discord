import { type ReactNode } from 'react';
export type QuestCardAction = 'menu' | 'bonus' | 'details';
export interface QuestCardProps {
    /** The name of the quest, without the word Quest. */
    name: string;
    /** What you get, such as "700 Orbs" or "an Avatar Decoration". */
    reward: string;
    /** The URL of a picture of the reward, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
    rewardImage?: string;
    /** How many times more Orbs you get, such as 1.2. Draws a pill after the reward. */
    bonus?: number;
    /** You have Nitro. The pill for `bonus` then says "1.2x" in place of "Unlock 1.2x", and the card glows. */
    nitro?: boolean;
    /** You get the bonus through Xbox Game Pass. The pill is blue and has no Nitro icon. */
    xboxGamePass?: boolean;
    /** What to do. A long text is cut off until you point at the card. */
    description: string;
    /** Who pays for the quest, after "Promoted by". */
    promoter: string;
    /** The last day to do it, such as "1/8". Hidden once the reward is claimed. */
    endsAt?: string;
    /** A problem with your progress, in a line under "Promoted by" with a red icon and the button "See Details". */
    error?: string;
    /** Something to know about your progress, in the same line with a white icon. `error` takes its place. */
    hint?: string;
    /** The URL of the wide picture at the top. */
    image: string;
    /** The logo of the game over the picture, as text or a picture. */
    logo?: ReactNode;
    /** Badges in the top left corner of the picture. */
    badges?: ReactNode;
    /** How far you are. It sets the text of the button, and every state after `available` draws a ring around the reward. */
    state?: 'available' | 'accepted' | 'completed' | 'claimed';
    /** How much of the ring is green, from 0 to 100. Only used while `state` is `accepted`. */
    progress?: number;
    /** Progress is being recorded right now. Hides errors and hints. */
    progressing?: boolean;
    /** The quest has ended. Hides the bonus and the text over the ring. */
    expired?: boolean;
    /** The text of the main button, such as "Watch 30s". Without it, every `state` has its own. */
    buttonLabel?: string;
    /** Shows a spinner on the main button while you accept the quest or claim the reward. */
    loading?: boolean;
    /** The text of a second button for the site of the game, such as "Get the Game". */
    linkLabel?: string;
    /** Called by the play button on the picture, shown only when this is set. */
    onPlay?: () => void;
    /** Called by the main button. */
    onClick?: () => void;
    /** Called by the button that `linkLabel` adds. */
    onLinkClick?: () => void;
    /** Called by the three dots (`menu`), by the pill for `bonus` and by "See Details" (`details`). */
    onAction?: (action: QuestCardAction) => void;
    /** Draws it as if the pointer is over it, for screenshots: the whole text, and the progress over the reward. */
    hovered?: boolean;
    /** More classes for the card. */
    className?: string;
    /** Your own buttons in place of the ones at the bottom. */
    actions?: ReactNode;
}
export declare const QUEST_CARD_BUTTONS: {
    readonly available: {
        readonly label: "Accept Quest";
        readonly variant: "primary";
    };
    readonly accepted: {
        readonly label: "Quest Accepted";
        readonly variant: "secondary";
    };
    readonly completed: {
        readonly label: "Claim Reward";
        readonly variant: "primary";
    };
    readonly claimed: {
        readonly label: "View Reward";
        readonly variant: "primary";
    };
};
export declare function QuestCard({ name, reward, rewardImage, bonus, nitro, xboxGamePass, description, promoter, endsAt, error, hint, image, logo, badges, state, progress, progressing, expired, buttonLabel, loading, linkLabel, onPlay, onClick, onLinkClick, onAction, hovered, className, actions }: QuestCardProps): import("react").JSX.Element;
