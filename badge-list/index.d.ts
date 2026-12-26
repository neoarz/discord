import type { ComponentProps } from 'react';
import { type NitroTooltipContentProps } from '../nitro-tooltip/index.js';
export interface BadgeListBadge {
    /** The title of the tooltip, such as "Early Supporter". Each badge in the list needs a different one. */
    readonly label: string;
    /** The text below the title in the tooltip, such as "Unlocked on Mar 3, 2024". */
    readonly description?: string;
    /** The small line above the title in the tooltip, such as the name of a badge whose level is the title. */
    readonly eyebrow?: string;
    /** The URL of the picture. Discord's own are in `discord-ui/assets/badges`, such as `discord-ui/assets/badges/nitro-gold`. */
    readonly image: string;
    /** Draws a mark for how rare the badge is in the tooltip. */
    readonly rarity?: NitroTooltipContentProps['rarity'];
    /** Draws a ring over the picture in the tooltip that fills up until you get the next badge. */
    readonly progress?: NitroTooltipContentProps['progress'];
}
export interface BadgeListProps extends Omit<ComponentProps<'div'>, 'children' | 'onSelect'> {
    /** The badges to draw, all of them. An empty list draws nothing, unless it is `editable`. */
    badges: readonly BadgeListBadge[];
    /** How many badges the person has in total. If that is more than in `badges`, a number such as "+3" is added. */
    count?: number;
    /** Draws the box around the badges. Discord leaves it out for apps. */
    framed?: boolean;
    /** For your own badges: a pencil appears while you point at them, and an empty list becomes a button. */
    editable?: boolean;
    /** Draws a dot on the corner, for a new badge of your own. Not drawn on an empty list. */
    unread?: boolean;
    /** Draws it as if the pointer is over it. */
    hovered?: boolean;
    /** Called with the badge you click. In an `editable` list the click calls `onEdit` instead. */
    onSelect?: (badge: BadgeListBadge) => void;
    /** Called by the pencil, and by the button of an empty list. Needs `editable`. */
    onEdit?: () => void;
    /** Called by the number, such as "+3". With `editable` the number is not a button. */
    onViewAll?: () => void;
}
export declare function BadgeList({ badges, count, framed, editable, unread, hovered, onSelect, onEdit, onViewAll, className, ...props }: BadgeListProps): import("react").JSX.Element | null;
