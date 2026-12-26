import type { ReactNode } from 'react';
export interface UnsavedChangesBarProps {
    /** Shows moving dots in the save button, which then does nothing. */
    saving?: boolean;
    /** Draws the bar in red, as after an attempt to leave the page. */
    emphasized?: boolean;
    /** A message in place of the text, such as "Too many server tag updates. Please try again later." The bar keeps its color. */
    error?: string;
    /** Turns the save button off, for changes that cannot be saved yet. The reset button still works. */
    disabled?: boolean;
    /** Draws the reset button before the save button. */
    showReset?: boolean;
    /** Draws the save button. Without it, the changes can only be undone. */
    showSave?: boolean;
    /** The text of the save button. */
    saveLabel?: string;
    /** The color of the save button, such as `primary` for an offer to boost. */
    saveVariant?: 'success' | 'primary' | 'danger';
    /** A tooltip on the save button, such as the reason why it is `disabled`. */
    saveTooltip?: string;
    /** The text of the button that undoes the changes. */
    resetLabel?: string;
    /** Called by the reset button. */
    onReset?: () => void;
    /** Called by the save button. */
    onSave?: () => void;
    /** The text on the left. It is cut off when it does not fit in one line. */
    children?: ReactNode;
    /** Classes for the bar. */
    className?: string;
}
export declare function UnsavedChangesBar({ saving, emphasized, error, disabled, showReset, showSave, saveLabel, saveVariant, saveTooltip, resetLabel, onReset, onSave, children, className }: UnsavedChangesBarProps): import("react").JSX.Element;
