import { type ComponentProps } from 'react';
export interface SliderProps extends Omit<ComponentProps<'input'>, 'type' | 'size' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'onChange'> {
    /** The number the handle is at. Change it yourself in `onChange`. */
    value?: number;
    /** The number at first, when you do not set `value`. Without it, that is `min`. */
    defaultValue?: number;
    /** The number at the left end. */
    min?: number;
    /** The number at the right end. */
    max?: number;
    /** The distance between two values. It is ignored while the handle snaps to `markers`. */
    step?: number;
    /** Numbers that get a line and a text above the bar. With two or more, the handle snaps to them. */
    markers?: readonly number[];
    /** Set it to `false` to let the handle stop between the `markers`. */
    snap?: boolean;
    /** The marker with the brighter text, for the value Discord starts with. */
    defaultMarker?: number;
    /** Makes the text of a marker. Without it, the number itself is shown. */
    formatMarker?: (value: number) => string;
    /** Makes the text of the bubble. Without it, the bubble shows how far the handle is, in percent. */
    formatValue?: (value: number) => string;
    /** Keeps the bubble open, for screenshots. There is no bubble while the handle snaps to `markers`. */
    open?: boolean;
    /** Called with the new number while someone moves the handle. */
    onChange?: (value: number) => void;
}
export declare function Slider({ value, defaultValue, min, max, step, markers: unsortedMarkers, snap, defaultMarker, formatMarker, formatValue, open, onChange, onKeyDown, className, disabled, ...props }: SliderProps): import("react").JSX.Element;
