import { type ComponentProps, type ReactNode } from 'react';
export interface AutocompleteGifsProps {
    /** One AutocompleteGif for each result. */
    children: ReactNode;
}
export declare function AutocompleteGifs({ children }: AutocompleteGifsProps): import("react").JSX.Element;
export interface AutocompleteGifProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The URL of the picture. It is 150 pixels tall. */
    src: string;
    /** What the picture shows, for a screen reader. */
    alt?: string;
    /** Fills the space around the picture, for the one that Enter would send. */
    selected?: boolean;
}
export declare function AutocompleteGif({ src, alt, selected, className, ...props }: AutocompleteGifProps): import("react").JSX.Element;
