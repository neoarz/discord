import { type ComponentProps } from 'react';
export interface StepperProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
    /** The number. Change it yourself in `onChange`. */
    value?: number;
    /** The number at first, when you do not set `value`. Without it, that is `min`. */
    defaultValue?: number;
    /** The smallest number. The minus button stops there, and an emptied field counts as this. */
    min?: number;
    /** The largest number. The plus button stops there. Without it there is no limit. */
    max?: number;
    /** How much a click on a button adds or takes away. */
    step?: number;
    /** Dims the field and both buttons. */
    disabled?: boolean;
    /** Called with the new number after a click or while someone types, always between `min` and `max`. */
    onChange?: (value: number) => void;
}
export declare function Stepper({ value, defaultValue, min, max, step, disabled, onChange, className, ...props }: StepperProps): import("react").JSX.Element;
