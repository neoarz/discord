import { type ReactNode, type RefObject } from 'react';
export interface ExpressionPickerNitroBarProps {
    /** What Nitro would give you here, such as `Unlock every emoji with Nitro`. */
    children: ReactNode;
    /** The element that scrolls, with one child for each section. */
    listRef: RefObject<HTMLElement | null>;
    /** Which of these sections need Nitro, in order. An empty list hides the bar, for a search. */
    locked: readonly (boolean | undefined)[];
    /** Called by the Get Nitro button. */
    onClick?: () => void;
}
export declare function ExpressionPickerNitroBar({ children, listRef, locked, onClick }: ExpressionPickerNitroBarProps): import("react").JSX.Element;
