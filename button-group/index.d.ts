import { type ComponentProps } from 'react';
export interface ButtonGroupProps extends ComponentProps<'div'> {
    /** `vertical` puts the buttons below each other. */
    orientation?: 'horizontal' | 'vertical';
    /** Fills the width. Buttons with text share it, icon buttons keep their size. */
    fullWidth?: boolean;
    /** Lets buttons that do not fit move to a new line. If a text would still be cut off, all buttons stand below each other. */
    wrap?: boolean;
}
export declare function ButtonGroup({ orientation, fullWidth, wrap, className, ref, ...props }: ButtonGroupProps): import("react").JSX.Element;
