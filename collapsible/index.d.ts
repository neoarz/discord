import { type ComponentProps, type ReactNode } from 'react';
/** Put a CollapsibleItem in it for each part. It has its own box outside a Container. */
export declare function Collapsible({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element | null;
export interface CollapsibleItemProps {
    /** The line you click, as plain text. Cut off when it does not fit on one line. */
    label: string;
    /** A smaller text under the label, as plain text, up to two lines. */
    description?: string;
    /** Shows the content at first. */
    defaultOpen?: boolean;
    /** Called with `true` when it opens and with `false` when it closes. */
    onOpenChange?: (open: boolean) => void;
    /** What it shows when it is open: TextDisplay, Section, ActionRow and other app components. */
    children: ReactNode;
}
export declare function CollapsibleItem({ label, description, defaultOpen, onOpenChange, children }: CollapsibleItemProps): import("react").JSX.Element;
