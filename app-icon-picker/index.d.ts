export interface AppIconPickerIcon {
    /** The name in the tooltip of the tile. It must be unique, because the picker uses it as the value. */
    readonly name: string;
    /** The URL of a square picture that fills the tile. */
    readonly image: string;
    /** Draws a lock in the corner. The icon can still be clicked. */
    readonly locked?: boolean;
}
export declare const APP_ICON_PICKER_ICONS: readonly AppIconPickerIcon[];
export interface AppIconPickerProps {
    /** The icons to choose from. Without it, the picker shows Discord's own. */
    icons?: readonly AppIconPickerIcon[];
    /** The name of the icon that is selected at first. Without it, the first icon is. */
    defaultValue?: string;
    /** Called with the name of the icon that was clicked. */
    onSelect?: (name: string) => void;
    /** Classes for the row of icons. */
    className?: string;
}
export declare function AppIconPicker({ icons, defaultValue, onSelect, className }: AppIconPickerProps): import("react").JSX.Element;
