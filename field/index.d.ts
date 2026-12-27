import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
declare const LAYOUTS: {
    readonly vertical: {
        readonly box: "";
        readonly labels: "mb-2";
    };
    readonly horizontal: {
        readonly box: "grid grid-cols-[auto_auto] gap-x-6";
        readonly labels: "";
    };
};
export interface FieldProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The name of the control, above it or on its left. */
    label?: string;
    /** A 16 pixel icon before the label. */
    icon?: IconName;
    /** Something small after the label, such as a [Badge](/components/badge). */
    badge?: ReactNode;
    /** Marks the control as required and draws a red star after the label. */
    required?: boolean;
    /** Smaller text under the label. */
    description?: ReactNode;
    /** Puts the control under the label, or on its right with `horizontal`. */
    layout?: keyof typeof LAYOUTS;
    /** Small text under the control. An `error` or `success` replaces it. */
    helperText?: ReactNode;
    /** Red text with an icon under the control. It wins over `success`. */
    error?: string;
    /** Green text with an icon under the control. */
    success?: string;
    /** Something at the end of the line under the control, such as a [TextInputCount](/components/text-input). */
    trailing?: ReactNode;
    /** Dims the texts and turns off the control. */
    disabled?: boolean;
    /** The control, such as a [TextInput](/components/text-input). Pass a single element, so that the field can name it, turn it red and turn it off. */
    children: ReactNode;
}
/** A label with its control, in Discord's own windows. The one in an app's form is AppField. */
export declare function Field({ label, icon, badge, required, description, layout, helperText, error, success, trailing, disabled, className, children, ...props }: FieldProps): import("react").JSX.Element;
export {};
