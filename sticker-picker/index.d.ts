import { type ExpressionPickerServer } from '../expression-picker/index.js';
import { type IconName } from '../icon/index.js';
export { STICKER_PICKER_PACKS } from './sticker-picker-packs.js';
export interface StickerPickerSticker {
    /** The name in the bar at the bottom. The search looks for it. Different for each sticker of a section. */
    readonly name: string;
    /** The URL of the picture. */
    readonly src: string;
}
export interface StickerPickerSection {
    /** The heading, and the tooltip of its icon at the left. Different for each section. */
    readonly name: string;
    /** The icon of a section that is not a server or pack, such as `clock`. */
    readonly icon?: IconName;
    /** The server the stickers belong to. Its picture takes the place of an icon. */
    readonly server?: ExpressionPickerServer;
    /** The URL of the sticker that stands for a pack, when there is no `icon` or `server`. Without it, the first sticker. */
    readonly image?: string;
    /** Darkens the stickers and puts a lock on them, because they need Nitro. Clicking one still calls `onSelect`. */
    readonly locked?: boolean;
    /** The stickers of the section, in order. */
    readonly stickers: readonly StickerPickerSticker[];
    /** You may add stickers to this server. It ends with an Add Sticker button, or with one line that asks for stickers while it has none. */
    readonly canAdd?: boolean;
    /** Offers Server Boosts in that line, for a server without any. */
    readonly needsBoosts?: boolean;
}
export interface StickerPickerProps {
    /** The groups of stickers, in order. End with `STICKER_PICKER_PACKS` for the packs Discord has itself. Without any sticker, the picker offers Nitro. */
    sections: readonly StickerPickerSection[];
    /** The text in the search bar at first. */
    defaultQuery?: string;
    /** The names of the sections that start closed. */
    defaultCollapsed?: readonly string[];
    /** The name of the sticker in the bar at the bottom, until you point at another one. Without it, the first sticker. */
    defaultInspected?: string;
    /** Called with the sticker you click. */
    onSelect?: (sticker: StickerPickerSticker) => void;
    /** Called by the Add Sticker and Manage Stickers buttons of a section with `canAdd`. */
    onAddSticker?: () => void;
    /** Called by the Purchase Boosts button of a section with `needsBoosts`. */
    onBoost?: () => void;
    /** Called by the offers of Nitro: the bar that slides in while only locked sections are in view, and the Subscribe button. */
    onNitroClick?: () => void;
    /** Classes for the outer box. */
    className?: string;
}
/** Fills an ExpressionPicker. */
export declare function StickerPicker({ sections, defaultQuery, defaultCollapsed, defaultInspected, onSelect, onAddSticker, onBoost, onNitroClick, className }: StickerPickerProps): import("react").JSX.Element;
