export interface StickerProps {
    /** The name in the tooltip. */
    name: string;
    /** The URL of the picture. */
    src: string;
    /** The width and height in pixels. In a message it is 160. */
    size?: number;
    /** Classes for the button around the picture. */
    className?: string;
    /** Called when it is clicked. */
    onClick?: () => void;
}
export declare function Sticker({ name, src, size, className, onClick }: StickerProps): import("react").JSX.Element;
export interface StickerPackPopoutProps {
    /** The name of the sticker, at the top. */
    name: string;
    /** The name of the pack it belongs to. */
    packName: string;
    /** The URLs of other stickers in the pack. The first three are drawn. */
    images: readonly string[];
    /** Says that the pack is no longer available, and removes the button that shows more stickers. */
    unavailable?: boolean;
    /** Called by the button that shows more stickers. */
    onViewMore?: () => void;
}
/** What opens when you click a sticker of one of Discord's own packs. For a server's sticker, use `EmojiPopout`. */
export declare function StickerPackPopout({ name, packName, images, unavailable, onViewMore }: StickerPackPopoutProps): import("react").JSX.Element;
