import { type ComponentProps } from 'react';
export interface RoleCircleProps extends Omit<ComponentProps<'span'>, 'color' | 'children'> {
    /** The color of the role as any CSS color, or the two or three colors of a gradient. */
    color?: string | readonly string[];
}
export declare function RoleCircle({ color, className, style, ...props }: RoleCircleProps): import("react").JSX.Element | null;
export interface RoleCircleOutlinedProps extends Omit<ComponentProps<'svg'>, 'color'> {
    /** The color of the role as any CSS color, or the two or three colors of a gradient. Without a color nothing is drawn. */
    color?: string | readonly string[];
    /** Draws a gray square with round corners behind the dot. */
    showBackground?: boolean;
}
export declare function RoleCircleOutlined({ color, showBackground, className, ...props }: RoleCircleOutlinedProps): import("react").JSX.Element | null;
