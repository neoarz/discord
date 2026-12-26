import { type ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
export interface SegmentedControlOption {
    /** What `onChange` gets for this option. Give every option a different one. */
    readonly value: string;
    /** The text of the option. With an `icon` it is a tooltip in place of the text. */
    readonly label: string;
    /** A 16 pixel icon in place of the text. */
    readonly icon?: IconName;
    /** Dims this option. It cannot be chosen. */
    readonly disabled?: boolean;
}
export interface SegmentedControlProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
    /** The choices, from left to right. They share the width equally. */
    options: readonly SegmentedControlOption[];
    /** The value that is chosen. Change it yourself in `onChange`. */
    value?: string;
    /** The value that is chosen at first. Without it, that is the first option. */
    defaultValue?: string;
    /** Dims the whole box. Nothing can be chosen. */
    disabled?: boolean;
    /** Called with the value someone chooses. */
    onChange?: (value: string) => void;
}
export declare function SegmentedControl({ options, value, defaultValue, disabled, onChange, className, ...props }: SegmentedControlProps): import("react").JSX.Element;
