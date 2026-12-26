import { type ReactNode } from 'react';
export interface AppFieldProps {
    /** The name of the control, above it. */
    label: string;
    /** A text between the label and the control. */
    description?: string;
    /** What is wrong, after the label, which turns red. It hides the star of `required`. */
    error?: string;
    /** Draws a red star after the label. */
    required?: boolean;
    /** One control, such as a TextInput, a TextArea or an AppSelect. It is named by the label. */
    children: ReactNode;
    /** Classes for the outer box. */
    className?: string;
}
export declare function AppField({ label, description, error, required, children, className }: AppFieldProps): import("react").JSX.Element;
