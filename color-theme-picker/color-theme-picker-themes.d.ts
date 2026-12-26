export interface ColorTheme {
    /** The name in the tooltip of the tile. It must be unique, because the picker uses it as the value. */
    readonly name: string;
    /** Any CSS background, usually a gradient. */
    readonly background: string;
    /** Whether the theme is light or dark. The tile gets a white or a black shade to match. */
    readonly appearance: 'light' | 'dark';
}
export declare const COLOR_THEME_PICKER_THEMES: readonly ColorTheme[];
