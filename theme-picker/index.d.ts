import { type ReactNode } from 'react';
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
        readonly className: "bg-dc-primary-600 dc-light:bg-white dc-dark:bg-dc-plum-20 dc-onyx:bg-black";
    };
};
export type ThemePickerTheme = keyof typeof TILES;
export interface ThemePickerProps {
    /** The heading above the tiles. */
    title?: string;
    /** The themes to show, in this order. Without it, all five are shown. */
    themes?: readonly ThemePickerTheme[];
    /** The theme that is selected at first. Without it, none is. */
    defaultValue?: ThemePickerTheme;
    /** Called with the theme that was clicked. */
    onSelect?: (theme: ThemePickerTheme) => void;
    /** More tiles after the themes, each a ThemePickerTile. */
    children?: ReactNode;
    /** Classes for the row of tiles. */
    className?: string;
}
export declare function ThemePicker({ title, themes, defaultValue, onSelect, children, className }: ThemePickerProps): import("react").JSX.Element;
export interface ThemePickerTileProps {
    /** The name in the tooltip, also read by screen readers. */
    label: string;
    /** Draws a blurple border and a check in the corner. */
    selected?: boolean;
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
    /** Called when the tile is clicked, also when it is already selected. */
    onClick?: () => void;
    /** A picture or an icon on top of the background. */
    children?: ReactNode;
}
export declare function ThemePickerTile({ label, selected, locked, badge, disabled, background, className, onClick, children }: ThemePickerTileProps): import("react").JSX.Element;
export {};
