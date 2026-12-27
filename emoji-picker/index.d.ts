import { type ExpressionPickerServer } from '../expression-picker/index.js';
import { type IconName } from '../icon/index.js';
export { EMOJI_PICKER_SECTIONS } from './emoji-picker-sections.js';
export interface EmojiPickerEmoji {
    /** The emoji: a character, or the URL of a custom one. */
    readonly value: string;
    /** The name without colons, such as `thumbsup`. Different for each emoji of a section. */
    readonly name: string;
    /** More names for the same emoji. The search finds them, and the bar at the bottom lists them. */
    readonly otherNames?: readonly string[];
    /** Draws it in the skin tone chosen beside the search bar. Only for a `value` that is a character. */
    readonly skinTones?: boolean;
    /** Puts a star before the name in the bar at the bottom. It does not add the emoji to a favorites section. */
    readonly favorite?: boolean;
    /** The server it came from in Favorites or Frequently Used. */
    readonly source?: ExpressionPickerServer;
    /** How often and how recently you use it. A score above 100 raises its search rank. */
    readonly usageScore?: number;
    /** Marks one emoji that needs Nitro in a regular section. */
    readonly locked?: boolean;
    /** A label in the bar at the bottom: Popular or Newly Added. */
    readonly tag?: 'popular' | 'new';
}
export interface EmojiPickerSection {
    /** The heading, and the tooltip of its icon at the left. Different for each section. */
    readonly name: string;
    /** The icon of a section that is not a server, such as `clock`. */
    readonly icon?: IconName;
    /** The server the emoji belong to. Its picture takes the place of an icon. */
    readonly server?: ExpressionPickerServer;
    /** A separate row of top emoji before Favorites, with a trophy. Up to three new emoji go together at the end. */
    readonly top?: boolean;
    /** Colors the section and puts a lock on its rail icon. A locked server shows three rows until you open the rest. */
    readonly locked?: boolean;
    /** The emoji of the section, in order. */
    readonly emoji: readonly EmojiPickerEmoji[];
}
export interface EmojiPickerProps {
    /** The groups of emoji, in order. End with `EMOJI_PICKER_SECTIONS` for the emoji Discord has itself. */
    sections: readonly EmojiPickerSection[];
    /** `chat` fills an ExpressionPicker. `reaction` stands alone, 498 by 440 pixels. */
    type?: 'chat' | 'reaction';
    /** The text in the search bar at first. */
    defaultQuery?: string;
    /** The skin tone at first, for emoji with `skinTones`. */
    defaultSkinTone?: EmojiPickerSkinTone;
    /** Starts with the list of skin tones open. */
    defaultSkinTonesOpen?: boolean;
    /** The names of the sections that start closed. */
    defaultCollapsed?: readonly string[];
    /** The name of the emoji in the bar at the bottom, until you point at another one. Without it, the first emoji. */
    defaultInspected?: string;
    /** Classes for the outside, such as another height for `reaction`. */
    className?: string;
    /** Turns on Super Reactions: a purple edge, and the round button beside the search bar is filled. Only for `reaction`. */
    superReaction?: boolean;
    /** Called with the emoji, its value in the chosen skin tone, and whether to finish picking. Shift keeps the picker open. */
    onSelect?: (emoji: EmojiPickerEmoji, value: string, isFinalSelection: boolean) => void;
    /** Called instead of `onSelect` on Alt-click. */
    onToggleFavorite?: (emoji: EmojiPickerEmoji) => void;
    /** Called when the heart beside Get Nitro changes. */
    onWishlistChange?: (selected: boolean) => void;
    /** Called by the round button beside the search bar with the new value for `superReaction`. */
    onSuperReactionChange?: (superReaction: boolean) => void;
    /** Shows Add Emoji in both kinds of picker. Turn it off in a direct message. */
    showAddEmoji?: boolean;
    /** Called by the Add Emoji button. */
    onAddEmoji?: () => void;
    /** Called by the offer of Nitro, which slides in while only locked sections are in view. */
    onNitroClick?: () => void;
}
export declare function EmojiPicker({ sections, type, defaultQuery, defaultSkinTone, defaultSkinTonesOpen, defaultCollapsed, defaultInspected, className, superReaction, onSelect, onToggleFavorite, onWishlistChange, onSuperReactionChange, showAddEmoji, onAddEmoji, onNitroClick }: EmojiPickerProps): import("react").JSX.Element;
declare const SKIN_TONES: readonly [{
    readonly name: "none";
    readonly modifier: "";
    readonly label: "None";
}, {
    readonly name: "light";
    readonly modifier: "🏻";
    readonly label: "Light skin tone";
}, {
    readonly name: "medium-light";
    readonly modifier: "🏼";
    readonly label: "Medium-light skin tone";
}, {
    readonly name: "medium";
    readonly modifier: "🏽";
    readonly label: "Medium skin tone";
}, {
    readonly name: "medium-dark";
    readonly modifier: "🏾";
    readonly label: "Medium dark skin tone";
}, {
    readonly name: "dark";
    readonly modifier: "🏿";
    readonly label: "Dark skin tone";
}];
export type EmojiPickerSkinTone = (typeof SKIN_TONES)[number]['name'];
export interface EmojiPickerSkinTonesProps {
    /** The skin tone of the hand at first. */
    defaultValue?: EmojiPickerSkinTone;
    /** Starts with the list open. */
    defaultOpen?: boolean;
    /** Called with the name of the skin tone you click. */
    onSelect?: (tone: EmojiPickerSkinTone) => void;
}
export declare function EmojiPickerSkinTones({ defaultValue, defaultOpen, onSelect }: EmojiPickerSkinTonesProps): import("react").JSX.Element;
