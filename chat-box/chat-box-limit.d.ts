export interface ChatBoxLimitProps {
    /** The characters left. Below zero the number is red, because the message is too long. */
    remaining: number;
    /** Shows the number. Turn it off to leave only the wheel, as in the middle of a long message. */
    showCount?: boolean;
    /** Offers longer messages with Nitro below the number. `icon` shows only a wheel, without the words. */
    showNitroOffer?: boolean | 'icon';
    /** The most characters you can write with Nitro. It puts a wheel before the number, until the message is too long. */
    nitroLimit?: number;
    /** Classes for the outside, such as its position in the box. */
    className?: string;
    /** Called by the offer of longer messages with Nitro. */
    onNitroClick?: () => void;
}
export declare function ChatBoxLimit({ remaining, showCount, showNitroOffer, nitroLimit, className, onNitroClick }: ChatBoxLimitProps): import("react").JSX.Element;
