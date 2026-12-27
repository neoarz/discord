import type { ReactNode } from 'react';
export interface CommandFormOption {
    /** The gray label at the start of the option. */
    readonly name: string;
    /** What was filled in: text, or a Mention. Leave it out for an empty option. */
    readonly value?: ReactNode;
    /** Draws a red edge for a missing or wrong value once you leave the option. */
    readonly invalid?: boolean;
    /** Draws the edge of the option you are filling in. */
    readonly selected?: boolean;
}
export interface CommandFormProps {
    /** The name of the command, without the slash. */
    name: string;
    /** The options already added, in order. */
    options?: readonly CommandFormOption[];
    /** How many options you could still add, written at the end as `+1 more`. With 0 nothing is written. */
    remainingCount?: number;
    /** Classes for the outer box. */
    className?: string;
}
/** Pass it to a ChatBox as its children. */
export declare function CommandForm({ name, options, remainingCount, className }: CommandFormProps): import("react").JSX.Element;
export interface CommandFormBarProps {
    /** The option you are filling in, or the command with its slash. */
    title: string;
    /** What the command or option is for, after the title. */
    description?: string;
    /** What is wrong with the value, in red in place of the description. */
    error?: string;
    /** Called by the close button. The bar stays until you remove it. */
    onClose?: () => void;
}
/** Explains the command or the option. Pass it to `bars` of the ChatBox. */
export declare function CommandFormBar({ title, description, error, onClose }: CommandFormBarProps): import("react").JSX.Element;
