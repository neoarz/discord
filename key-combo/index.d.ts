import type { ComponentProps } from 'react';
export interface KeyComboProps extends Omit<ComponentProps<'span'>, 'children'> {
    /** The keys in lowercase, joined with a plus, such as `mod+shift+u`. */
    shortcut: string;
    /** `mac` draws the signs of a Mac for keys such as Cmd and Shift, `windows` writes their names. */
    platform?: 'mac' | 'windows';
    /** Paler text, for a shortcut that should not stand out. */
    muted?: boolean;
}
export declare function KeyCombo({ shortcut, platform, muted, className, ...props }: KeyComboProps): import("react").JSX.Element;
