import { type ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
import type { RoleCircleProps } from '../role-circle/index.js';
export interface RoleListRole {
    /** The text of the pill. Each role in the list needs a different one. */
    readonly name: string;
    /** The color of the dot, or the two or three colors of a gradient. Without one the dot is gray. */
    readonly color?: RoleCircleProps['color'];
    /** The URL of a small picture after the name. */
    readonly iconUrl?: string;
    /** An icon before the name, such as `link` for a role that comes from a connection. */
    readonly icon?: IconName;
}
export interface RoleListProps extends Omit<ComponentProps<'div'>, 'children'> {
    /** The roles, in the order to draw them. */
    roles: readonly RoleListRole[];
    /** How many lines to fill. The roles that do not fit are hidden behind a button such as "+3". */
    maxLines?: number;
    /** Shows all roles at the start, with an arrow that hides them again. Only matters with `maxLines`. */
    defaultOpen?: boolean;
    /** Draws a button that adds a role, and a cross on each role. */
    editable?: boolean;
    /** Called by the button that adds a role. Needs `editable`. */
    onAdd?: () => void;
    /** Called with the role whose cross was clicked. Needs `editable`. You take it out of `roles` yourself. */
    onRemove?: (role: RoleListRole) => void;
}
export declare function RoleList({ roles, maxLines, defaultOpen, editable, onAdd, onRemove, className, ...props }: RoleListProps): import("react").JSX.Element;
