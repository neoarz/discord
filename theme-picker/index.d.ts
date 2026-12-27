import { type KeyboardEvent, type ReactNode } from 'react';
declare const TILES: {
    readonly light: {
        readonly label: "Light";
        readonly className: "bg-white";
    };
    readonly ash: {
        readonly label: "Ash";
        readonly className: "bg-dc-primary-600";
    };
    readonly dark: {
        readonly label: "Dark";
        readonly className: "bg-dc-plum-20";
    };
    readonly onyx: {
        readonly label: "Onyx";
        readonly className: "bg-black";
    };
    readonly system: {
        readonly label: "Sync with computer";
    };
};
export type ThemePickerTheme = keyof typeof TILES;
/** Horizontal radio groups move focus without changing the choice. */
export declare function movePickerFocus(event: KeyboardEvent<HTMLElement>): void;
export interface ThemePickerProps {
    /** The heading above the tiles. */
    title?: string;
    /** The themes to show, in this order. Without it, all five are shown. */
    themes?: readonly ThemePickerTheme[];
    /** The color of "Sync with computer". By default it follows the computer's light or dark setting. */
    systemTheme?: Exclude<ThemePickerTheme, 'system'>;
    /** The theme that is selected at first. Without it, none is. */
    defaultValue?: ThemePickerTheme;
    /** Called with the theme that was clicked. */
    onSelect?: (theme: ThemePickerTheme) => void;
    /** More tiles after the themes, each a ThemePickerTile. */
    children?: ReactNode;
    /** Classes for the row of tiles. */
    className?: string;
}
export declare function ThemePicker({ title, themes, systemTheme, defaultValue, onSelect, children, className }: ThemePickerProps): import("react").JSX.Element;
export interface ThemePickerTileProps {
    /** The name in the tooltip, also read by screen readers. */
    label: string;
    /** Draws a blurple border and a check in the corner. */
    selected?: boolean;
    /** Draws the check on the custom theme tile while it still opens the editor. */
    showSelectionCircle?: boolean;
    /** The first tile in a picker also gets a Tab stop. */
    tabIndex?: number;
    /** Draws a lock in the corner. The tile can still be clicked. */
    locked?: boolean;
    /** Draws a red dot in the corner until the tile is selected. */
    badge?: boolean;
    /** Draws the tile faded. It cannot be clicked. */
    disabled?: boolean;
    /** Any CSS background for the tile. */
    background?: string;
    /** Classes for the button inside the tile. */
    className?: string;
    /** Called when an unselected tile is activated. */
    onClick?: () => void;
    /** A picture or an icon on top of the background. */
    children?: ReactNode;
}
export declare function ThemePickerTile({ label, selected, showSelectionCircle, tabIndex, locked, badge, disabled, background, className, onClick, children }: ThemePickerTileProps): import("react").JSX.Element;
export {};
