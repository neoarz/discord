import { type ComponentProps, type ReactNode } from 'react';
export interface CarouselProps extends Omit<ComponentProps<'section'>, 'children' | 'onSelect'> {
    /** The content of each slide. With only one, there are no arrows or dots. */
    slides: readonly ReactNode[];
    /** The slide that is shown, counted from 0. Change it yourself in `onSelect`. */
    selected?: number;
    /** The slide that is shown at first, counted from 0, when you do not set `selected`. */
    defaultSelected?: number;
    /** Where the arrows and dots are: `under` the slides, or `over` them in white. */
    controls?: 'under' | 'over';
    /** Called with the position of the new slide, counted from 0. */
    onSelect?: (index: number) => void;
}
export declare function Carousel({ slides, selected, defaultSelected, controls, onSelect, className, ...props }: CarouselProps): import("react").JSX.Element;
