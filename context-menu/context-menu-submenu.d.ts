import { type ReactElement, type ReactNode } from 'react';
interface ContextMenuSubmenuProps {
    /** The item that opens it. */
    trigger: ReactElement<{
        'aria-expanded'?: boolean;
        'data-discord-hovered'?: boolean;
    }>;
    /** Keeps it open. */
    open?: boolean;
    /** The items. */
    children: ReactNode;
}
export declare function ContextMenuSubmenu({ trigger, open, children }: ContextMenuSubmenuProps): import("react").JSX.Element;
export {};
