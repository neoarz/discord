import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
export interface NumberBadgeProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The number. From 1000 on it is shortened to `1K+`, and it stops at `9K+`. A zero is drawn too. */
    count: number;
}
export declare function shorten(count: number): string;
export declare function NumberBadge({ count, className, style, ...props }: NumberBadgeProps): import("react").JSX.Element;
export interface NumberBadgeIconProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The icon in the circle. */
    icon: IconName;
}
/** A red circle of the same size with an icon in place of the number. Change its color with a class, such as `bg-dc-status-positive-background`. */
export declare function NumberBadgeIcon({ icon, className, ...props }: NumberBadgeIconProps): import("react").JSX.Element;
