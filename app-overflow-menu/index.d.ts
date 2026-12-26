import type { ReactNode } from 'react';
export interface AppOverflowMenuProps {
    /** The actions: ContextMenuItems, or ContextMenuGroups with a heading. */
    children: ReactNode;
    /** Keeps the menu open, for screenshots. */
    open?: boolean;
    /** Called with `true` when the menu opens and with `false` when it closes. */
    onOpenChange?: (open: boolean) => void;
    /** Classes for the button. */
    className?: string;
}
export declare function AppOverflowMenu({ children, open, onOpenChange, className }: AppOverflowMenuProps): import("react").JSX.Element;
