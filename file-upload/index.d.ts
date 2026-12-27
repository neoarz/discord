import { type ComponentProps } from 'react';
export interface FileUploadProps extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'placeholder' | 'onSelect'> {
    /** The text in the box while no file is chosen, and the accessible name. */
    placeholder?: string;
    /** The text of the button at the end. */
    buttonLabel?: string;
    /** The names of files that are shown as chosen at first. */
    defaultFileNames?: readonly string[];
    /** Called with all chosen files after each choice or drop. */
    onSelect?: (files: readonly File[]) => void;
}
export declare function FileUpload({ placeholder, buttonLabel, defaultFileNames, disabled, onSelect, onChange, onClick, className, ...props }: FileUploadProps): import("react").JSX.Element;
