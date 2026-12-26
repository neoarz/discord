import { type ComponentProps } from 'react';
export interface SpinnerProps extends ComponentProps<'span'> {
    /** The animation: two cubes for a page, three dots for a button, two turning dots, or a circle for a picture. `low-motion` is what people who want less motion see. */
    type?: 'wandering-cubes' | 'pulsing-ellipsis' | 'chasing-dots' | 'spinning-circle' | 'spinning-circle-simple' | 'low-motion';
}
export declare function Spinner({ type, className, ...props }: SpinnerProps): import("react").JSX.Element;
