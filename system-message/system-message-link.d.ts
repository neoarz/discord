import type { ReactNode } from 'react';
export declare function SystemMessageLink({ children, color, onClick }: {
    /** The name, or the words of the link. */
    children: ReactNode;
    /** Any CSS color, usually the role color of a person. */
    color?: string;
    /** Called when it is clicked. */
    onClick?: () => void;
}): import("react").JSX.Element;
