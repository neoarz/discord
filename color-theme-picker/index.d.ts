import { type ReactNode } from 'react';
import { COLOR_THEME_PICKER_THEMES, type ColorTheme } from './color-theme-picker-themes.js';
export { COLOR_THEME_PICKER_THEMES, type ColorTheme };
export declare function colorThemePickerBackground({ background, appearance }: ColorTheme): string;
export interface ColorThemePickerProps {
    /** The themes to choose from. Without it, the picker shows Discord's own. */
    themes?: readonly ColorTheme[];
    /** The name of the theme that is selected at first, or `Custom Theme` for the one in `custom`. */
    defaultValue?: string;
    /** The person's own theme, as any CSS background. It fills the first tile. Without it, that tile has a colored ring and cannot be selected. */
    custom?: string;
    /** Buttons on the right for people without Nitro, such as "Preview Theme". They also add a box around the picker and a link to Nitro. */
    actions?: ReactNode;
    /** Called with the name of the clicked theme. The first tile gives `Custom Theme`, also when `custom` is not set. */
    onSelect?: (name: string) => void;
    /** Classes for the outer box. */
    className?: string;
}
export declare function ColorThemePicker({ themes, defaultValue, custom, actions, onSelect, className }: ColorThemePickerProps): import("react").JSX.Element;
