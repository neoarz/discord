import { type ComponentProps } from 'react';
declare const STATES: {
    readonly default: {
        readonly box: "border-dc-input-border bg-dc-input-background";
        readonly variant: "secondary";
    };
    readonly copied: {
        readonly box: "border-dc-text-feedback-positive bg-dc-background-feedback-mod-positive";
        readonly variant: "success";
    };
    readonly failed: {
        readonly box: "border-dc-text-feedback-critical bg-dc-background-feedback-mod-critical";
        readonly variant: "danger";
    };
};
export interface CopyInputProps extends Omit<ComponentProps<'input'>, 'value' | 'onCopy'> {
    /** The text in the box, and what the button copies. */
    value: string;
    /** The text of the button. */
    label?: string;
    /** The text of the button after a click, while the box is green. */
    copiedLabel?: string;
    /** `primary` makes the button blue. Without it, the button is gray. */
    variant?: 'primary';
    /** Keeps the box in one state, `failed` in red. Without it, a click turns the box green, or red if the browser does not allow copying, until the pointer leaves it. */
    state?: keyof typeof STATES;
    /** Shown in place of the value, which is still copied. Set an empty text to show nothing. */
    hiddenText?: string;
    /** Called with the value when someone clicks the button, also if copying fails. */
    onCopy?: (value: string) => void;
}
export declare function CopyInput({ value, label, copiedLabel, variant, state, hiddenText, disabled, onCopy, className, ...props }: CopyInputProps): import("react").JSX.Element;
export {};
