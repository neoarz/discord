import { type ExpressionPickerServer } from '../expression-picker/index.js';
import { type IconName } from '../icon/index.js';
export { STICKER_PICKER_PACKS } from './sticker-picker-packs.js';
export interface StickerPickerSticker {
    /** The name in the bar at the bottom. The search looks for it. Different for each sticker of a section. */
    readonly name: string;
    /** The URL of the picture. */
    readonly src: string;
    /** The original server or pack when this sticker is in Favorites or Frequently Used. */
    readonly source?: ExpressionPickerServer;
    /** The picture of the pack, in place of a server icon. */
    readonly packImage?: string;
    /** A sticker that needs Nitro in an ordinary section. */
    readonly locked?: boolean;
    /** You have already marked it as a favorite. */
    readonly favorite?: boolean;
    /** How often and how recently you use it. A score of 100 leaves its search rank unchanged. */
    readonly usageScore?: number;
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
    /** Gives the section a Nitro background and a lock on its rail icon. */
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
    /** Called with the chosen sticker. */
    onSelect?: (sticker: StickerPickerSticker) => void;
    /** Called instead of `onSelect` when you Alt-click a sticker you can send. */
    onToggleFavorite?: (sticker: StickerPickerSticker) => void;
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
export declare function StickerPicker({ sections, defaultQuery, defaultCollapsed, defaultInspected, onSelect, onToggleFavorite, onAddSticker, onBoost, onNitroClick, className }: StickerPickerProps): import("react").JSX.Element;
