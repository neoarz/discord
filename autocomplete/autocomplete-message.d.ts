import type { ComponentProps, ReactNode } from 'react';
export interface AutocompleteMessageProps extends ComponentProps<'div'> {
    /** The text, in place of the usual `No options match your search`. */
    children?: ReactNode;
}
export declare function AutocompleteMessage({ className, children, ...props }: AutocompleteMessageProps): import("react").JSX.Element;
