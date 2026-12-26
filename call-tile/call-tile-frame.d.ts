import type { ComponentProps, ReactNode } from 'react';
type Size = 'sm' | 'md';
export interface CallTileFrameProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** `sm` has smaller text and margins, for a tile up to 220 pixels wide. */
    size?: Size;
    /** Draws it as if the pointer is over it, with its buttons shown, for screenshots. */
    hovered?: boolean;
    /** Called by the button with three dots, shown while you point at the tile. */
    onOptions?: () => void;
}
export interface CallTileGame {
    /** The name of the game. */
    readonly name: string;
    /** The URL of a small square picture. */
    readonly iconUrl: string;
    /** Called when you click the game. */
    readonly onClick?: () => void;
}
interface CallTileFrameOwnProps extends Omit<CallTileFrameProps, 'title'> {
    title?: ReactNode;
    verified?: boolean;
    game?: CallTileGame;
    onGift?: () => void;
    playingSound?: boolean;
    muted?: boolean;
    onToggleMute?: () => void;
    corner?: ReactNode;
    center?: ReactNode;
    speaking?: boolean;
    children: ReactNode;
}
export declare function CallTileFrame({ size, title, verified, corner, speaking, playingSound, game, onGift, muted, onToggleMute, center, hovered, onOptions, className, children, ...props }: CallTileFrameOwnProps): import("react").JSX.Element;
export {};
