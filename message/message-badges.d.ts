import type { ComponentProps } from 'react';
export type MessageNewMemberBadgeProps = Omit<ComponentProps<'button'>, 'children'>;
export declare function MessageNewMemberBadge({ className, ...props }: MessageNewMemberBadgeProps): import("react").JSX.Element;
export interface MessageLinkedRoleBadgeProps extends Omit<ComponentProps<'button'>, 'children' | 'color'> {
    /** The name of the role. */
    name: string;
    /** The color of the role, as any CSS color. Without it, the circle is gray. */
    color?: string;
}
export declare function MessageLinkedRoleBadge({ name, color, className, ...props }: MessageLinkedRoleBadgeProps): import("react").JSX.Element;
