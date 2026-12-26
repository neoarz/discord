import { type TooltipBubbleProps } from '../tooltip/index.js';
declare const RARITIES: {
    readonly rare: {
        readonly icon: "experimental-rare";
        readonly label: "Rare";
        readonly className: "bg-dc-badge-rare-background text-dc-badge-rare-text before:bg-[linear-gradient(-78deg,var(--dc-badge-rare-border-gradient-start),var(--dc-badge-rare-border-gradient-end))]";
    };
    readonly epic: {
        readonly icon: "experimental-epic";
        readonly label: "Epic";
        readonly className: "bg-dc-badge-epic-background text-dc-badge-epic-text before:bg-[linear-gradient(-78deg,var(--dc-badge-epic-border-gradient-start),var(--dc-badge-epic-border-gradient-end))]";
    };
    readonly mythic: {
        readonly icon: "experimental-mythic";
        readonly label: "Mythic";
        readonly className: "bg-dc-badge-mythic-background text-dc-badge-mythic-text before:bg-[linear-gradient(-78deg,var(--dc-badge-mythic-border-gradient-start),var(--dc-badge-mythic-border-gradient-end))]";
    };
};
export interface NitroTooltipProgress {
    /** How full the ring is, from 0 to 100. */
    readonly value: number;
    /** A short text inside the ring, such as `5d`. */
    readonly text: string;
    /** Draws the ring in red in place of orange, when there is little time left. */
    readonly urgent?: boolean;
}
export interface NitroTooltipContentProps {
    /** The large line under the picture. It is drawn in capital letters. */
    title: string;
    /** The URL of the picture, drawn 64 pixels high. */
    image: string;
    /** Draws the picture 1.4 times as large, as Discord does for a badge that moves. It has no effect with `progress`. */
    animated?: boolean;
    /** Draws a ring over the corner of the picture that fills up until you get the badge. */
    progress?: NitroTooltipProgress;
    /** A small line above the title. */
    eyebrow?: string;
    /** A small line under the title. */
    description?: string;
    /** Draws a colored mark in the corner. Leave it out for common things. */
    rarity?: keyof typeof RARITIES;
    /** `nitro` slants the title, as for the Nitro badge. */
    variant?: 'default' | 'nitro';
}
export interface NitroTooltipProps extends NitroTooltipContentProps, Pick<TooltipBubbleProps, 'side' | 'className' | 'style'> {
}
export declare function NitroTooltip({ side, className, style, ...content }: NitroTooltipProps): import("react").JSX.Element;
export declare function NitroTooltipContent({ title, image, animated, progress, eyebrow, description, rarity, variant }: NitroTooltipContentProps): import("react").JSX.Element;
export {};
