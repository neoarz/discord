import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
import { type RoleCircleProps } from '../role-circle/index.js';
export interface RolePillProps extends Omit<ComponentProps<'div'>, 'color'>, Pick<RoleCircleProps, 'color'> {
    /** The URL of the picture of the role. It stands after the name, or before it when the pill is `tinted`. */
    iconUrl?: string;
    /** An icon between the dot and the name, such as `link` for a role that comes from a connection. */
    icon?: IconName;
    /** Draws a background in the color of the role in place of the border, as in the lists for moderators. */
    tinted?: boolean;
    /** Called by the cross after the name, shown only when this is set. In a `tinted` pill the cross covers the dot while you point at the pill. */
    onRemove?: () => void;
    /** The name of the role. When it is cut off, a tooltip shows all of it. */
    children: string;
}
export declare function RolePill({ color, iconUrl, icon, tinted, onRemove, className, style, children, ...props }: RolePillProps): import("react").JSX.Element;
