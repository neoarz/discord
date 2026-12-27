import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
export interface TabBarTab {
    /** Tabs do not need it. Only headers and separators do. */
    readonly type?: 'tab';
    /** What `onSelect` gets, and what `value` of the TabBar is compared with. Give every tab a different one. */
    readonly value: string;
    /** The text of the tab. */
    readonly label: string;
    /** A 20 pixel icon before the text. */
    readonly icon?: IconName;
    /** A number in round brackets after the text. Only drawn with `variant="rail"`. */
    readonly count?: number;
    /** Something small after the text: a [Badge](/components/badge), a [NumberBadge](/components/number-badge) or a short word. */
    readonly trailing?: ReactNode;
    /** `primary` fills the tab with blue, as Add Friend. `danger` makes it red, as Delete Server. */
    readonly variant?: 'primary' | 'danger';
    /** Dims the tab. It cannot be selected. */
    readonly disabled?: boolean;
    /** Makes this item a button that runs a command without changing the selected tab. */
    readonly onClick?: () => void;
}
export interface TabBarHeader {
    /** Makes this item a heading over the tabs below it. */
    readonly type: 'header';
    /** The text of the heading. */
    readonly label: string;
}
export interface TabBarSeparator {
    /** Makes this item a thin line between two groups of tabs. */
    readonly type: 'separator';
}
export interface TabBarProps extends Omit<ComponentProps<'div'>, 'color' | 'onSelect'> {
    /** The tabs, in the order they are drawn. Use headers and separators only in a vertical bar. */
    tabs: readonly (TabBarTab | TabBarHeader | TabBarSeparator)[];
    /** Puts the tabs in a row, or below each other as in a sidebar. */
    orientation?: 'horizontal' | 'vertical';
    /** Marks the selected tab with a line or with a filled box. `rail` is the newer look, with a thicker gray line under all tabs and a blue line that slides to the selected one. Only for a horizontal bar. */
    variant?: 'underline' | 'pill' | 'rail';
    /** The color of the selected tab with `variant="underline"`: gray, or the blue of Discord. */
    color?: 'grey' | 'brand';
    /** `sm` makes `pill` tabs at least 40 pixels wide and centers the label horizontally. */
    size?: 'sm' | 'md';
    /** The `value` of the selected tab. Change it yourself in `onSelect`. */
    value?: string;
    /** The `value` of the tab that is selected at first. Without it, that is the first tab that is not disabled. */
    defaultValue?: string;
    /** Called with the `value` of the tab someone clicks. */
    onSelect?: (value: string) => void;
}
export declare function TabBar({ tabs, orientation, variant, color, size, value, defaultValue, onSelect, className, ...props }: TabBarProps): import("react").JSX.Element;
