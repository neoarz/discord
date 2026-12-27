import type { ReactNode } from 'react';
export interface GiftProps {
    /** The large line, such as `A wild gift appears!` */
    title: string;
    /** What the gift is, and who sent it. Not shown when you are `unverified`. */
    children?: ReactNode;
    /** The URL of the picture of a game. Without it, the gift box of Nitro is drawn. An `expired` gift has neither. */
    image?: string;
    /** `open` can be accepted. `claimed` and `expired` turn the button off, and `expired` hides the picture. */
    state?: 'open' | 'claimed' | 'expired';
    /** You sent it. An `expired` gift then has a button for your gift inventory. */
    own?: boolean;
    /** The text of the button. Without it, that is Accept, Claimed for a `claimed` gift, or Launch Game with `launchable`. */
    actionLabel?: string;
    /** You own the game and can play it, so the button stays on. */
    launchable?: boolean;
    /** Adds a Gift Back button, and lets the card grow with its text. */
    giftBack?: boolean;
    /** Writes In library beside the button, for a game you accepted. */
    inLibrary?: boolean;
    /** Set to false if this account cannot redeem the gift, for example because of an existing subscription. */
    redeemable?: boolean;
    /** Writes in how many hours it expires. It is only shown while the gift is `open`. */
    hoursLeft?: number;
    /** The line at the right for a gift with more than one copy, such as `3 of 10 copies left`. */
    copiesLeft?: string;
    /** Your account is not verified: the button is off, and the text asks you to verify it. */
    unverified?: boolean;
    /** Whether the picture is at the right in place of the top. Without it, that depends on the room: it moves to the right above 660 pixels. */
    horizontal?: boolean;
    /** Called by the first button, whatever it says. */
    onAction?: () => void;
    /** Called by the Gift Back button of `giftBack`. */
    onGiftBack?: () => void;
    /** Called by In library, which `inLibrary` adds. */
    onOpenLibrary?: () => void;
    /** Called by the link that `unverified` adds. */
    onVerify?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function GiftLoading({ horizontal, className }: {
    /** Uses the shape of a card with the picture at the right. Without it, that depends on the room. */
    horizontal?: boolean;
    /** Classes for the outer box. */
    className?: string;
}): import("react").JSX.Element;
export declare function Gift({ title, children, image, state, own, launchable, actionLabel, giftBack, inLibrary, redeemable, hoursLeft, copiesLeft, unverified, horizontal, onAction, onGiftBack, onOpenLibrary, onVerify, className }: GiftProps): import("react").JSX.Element;
