import { type ReactNode } from 'react';
interface ContextMenuSubmenuProps {
    /** The item that opens it. */
    trigger: ReactNode;
    /** Keeps it open. */
    open?: boolean;
    /** The items. */
    children: ReactNode;
}
export declare function ContextMenuSubmenu({ trigger, open, children }: ContextMenuSubmenuProps): import("react").JSX.Element;
export {};
