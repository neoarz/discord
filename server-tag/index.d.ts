import { type ComponentProps } from 'react';
import { SERVER_TAG_BADGES } from './server-tag-badges.js';
export type ServerTagBadge = keyof typeof SERVER_TAG_BADGES;
export interface ServerTagDetails {
    /** The text of the tag. Discord allows up to four characters. */
    name: string;
    /** The small drawing before the text. */
    badge?: ServerTagBadge;
    /** Your own colors for the badge, as `#rrggbb`. The second is for badges with two colors. Without them, it has the colors Discord starts with. */
    badgeColors?: readonly [primary: string, secondary?: string];
    /** The URL of a picture in place of `badge`, such as one from Discord's servers. When it does not load, only the text is drawn. */
    image?: string;
}
export interface ServerTagProps extends ServerTagDetails, Omit<ComponentProps<'span'>, 'children'> {
    /** `sm` stands beside a name, `md` is the larger pill on a profile. */
    size?: 'sm' | 'md';
    /** Draws it faded, as beside the name of a direct message that you muted. */
    muted?: boolean;
}
export declare function ServerTag({ name, badge, badgeColors, image, size, muted, className, onClick, onKeyDown, ...props }: ServerTagProps): import("react").JSX.Element;
