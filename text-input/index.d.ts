import { type ComponentProps, type ReactNode, type RefObject } from 'react';
import { type IconName } from '../icon/index.js';
/** The box around every field you type in. `aria-invalid` on the field turns it red. */
export declare const TEXT_INPUT_BOX_CLASS: string;
export declare const TEXT_INPUT_FIELD_CLASS = "min-w-0 border-0 bg-transparent outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100 disabled:cursor-not-allowed";
/** Resetting a form puts the first text back without a change event. */
export declare function useFormReset(box: RefObject<HTMLElement | null>, onReset: () => void): void;
declare const SIZES: {
    readonly sm: {
        readonly box: "min-h-8 text-[14px]/[18px]";
        readonly slot: "size-[22px]";
        readonly input: "h-[30px]";
    };
    readonly md: {
        readonly box: "min-h-10";
        readonly slot: "size-[30px]";
        readonly input: "h-[38px]";
    };
};
export interface TextInputProps extends Omit<ComponentProps<'input'>, 'size' | 'prefix'> {
    /** Its height: 32 or 40 pixels. */
    size?: keyof typeof SIZES;
    /** A 16 pixel icon at the start of the box. */
    icon?: IconName;
    /** Text before the value that cannot be edited, such as `discord.gg/`. */
    prefix?: string;
    /** Makes `prefix` a button with a line after it, and is called by a click on it. */
    onPrefixClick?: () => void;
    /** A picture or button at the start of the box, after `icon`. */
    leading?: ReactNode;
    /** A button or picture at the end of the box. The clear and reveal buttons take its place while they are shown. */
    trailing?: ReactNode;
    /** Shows a button that empties the box while it has text. It also calls `onChange`. */
    clearable?: boolean;
    /** Shows a button that makes a password readable. It needs `type="password"`, and hides the clear button. */
    revealable?: boolean;
    /** Shows the number of characters under the box, with `maxLength` beside it if you set that. */
    showCharacterCount?: boolean;
}
export declare function TextInput({ size, icon, prefix, onPrefixClick, leading, trailing, clearable, revealable, showCharacterCount, className, type, value, defaultValue, onChange, ...props }: TextInputProps): import("react").JSX.Element;
export interface TextInputCountProps {
    /** The id used to describe the input with its count. */
    id?: string;
    /** The text whose characters are counted. */
    text: string;
    /** The limit after the number, as in `20 / 128`. */
    maxLength?: number;
}
export declare function TextInputCount({ text, maxLength, id }: TextInputCountProps): import("react").JSX.Element;
export interface TextInputButtonProps extends ComponentProps<'button'> {
    /** The icon of the button: 16 pixels, or 12 with `size="sm"`. */
    icon: IconName;
    /** The tooltip and accessible name. Use `aria-label` in place of it when you do not want the tooltip. */
    label?: string;
    /** The same `size` as the TextInput around it. The button is 24 or 32 pixels. */
    size?: keyof typeof SIZES;
}
export declare function TextInputButton({ icon, label, size, className, ...props }: TextInputButtonProps): import("react").JSX.Element;
export {};
