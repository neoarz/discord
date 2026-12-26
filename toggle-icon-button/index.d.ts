import { type ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
declare const VARIANTS: {
    readonly default: readonly ["text-dc-togglebutton-icon enabled:hover:border-dc-control-secondary-border enabled:hover:bg-dc-control-secondary-background-hover enabled:active:border-dc-togglebutton-border-active enabled:active:bg-dc-control-secondary-background-active", "aria-pressed:border-dc-togglebutton-border-selected aria-pressed:bg-dc-togglebutton-background-selected aria-pressed:text-dc-togglebutton-icon-selected enabled:aria-pressed:hover:border-dc-togglebutton-border-selected enabled:aria-pressed:hover:bg-dc-togglebutton-background-selected-hover enabled:aria-pressed:active:border-dc-togglebutton-border-active enabled:aria-pressed:active:bg-dc-togglebutton-background-selected-active enabled:aria-pressed:active:text-dc-togglebutton-icon"];
    readonly danger: readonly ["text-dc-togglebutton-critical-icon enabled:hover:border-dc-control-secondary-border enabled:hover:bg-dc-control-secondary-background-hover enabled:active:border-dc-togglebutton-critical-border-active enabled:active:bg-dc-control-secondary-background-active enabled:active:text-dc-togglebutton-critical-icon-selected", "aria-pressed:border-transparent aria-pressed:bg-dc-togglebutton-critical-background-selected aria-pressed:text-dc-togglebutton-critical-icon-selected enabled:aria-pressed:hover:border-transparent enabled:aria-pressed:hover:bg-dc-togglebutton-critical-background-selected-hover enabled:aria-pressed:active:border-dc-togglebutton-critical-border-active enabled:aria-pressed:active:bg-dc-togglebutton-background-selected-active"];
    readonly 'icon-only': readonly ["text-dc-togglebutton-icon-only-icon enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:hover:text-dc-togglebutton-icon-only-icon-hover enabled:active:bg-dc-control-icon-only-background-active", "aria-pressed:text-dc-togglebutton-icon-only-icon-selected"];
};
declare const SIZES: {
    readonly xs: {
        readonly box: "size-6 rounded-[4px]";
        readonly icon: 12;
    };
    readonly sm: {
        readonly box: "size-8 rounded-[8px]";
        readonly icon: 16;
    };
    readonly md: {
        readonly box: "size-10 rounded-[8px]";
        readonly icon: 20;
    };
};
export interface ToggleIconButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'onSelect'> {
    /** The picture in the button, also while it is on if there is no `selectedIcon`. */
    icon: IconName;
    /** Takes the place of `icon` while the button is on. */
    selectedIcon?: IconName;
    /** The tooltip, also read by screen readers. Use `aria-label` in its place to leave out the tooltip. */
    label?: string;
    /** How it looks while on: `default` gets a filled background, `danger` a red one, and with `icon-only` just the icon changes color. */
    variant?: keyof typeof VARIANTS;
    /** Its width and height: 24, 32 or 40 pixels. */
    size?: keyof typeof SIZES;
    /** Whether it is on, when you keep the state yourself. Change it in `onSelect`. */
    selected?: boolean;
    /** Whether it starts on, when the button keeps its own state. */
    defaultSelected?: boolean;
    /** Called on a click with the new state: `true` when it turns on. */
    onSelect?: (selected: boolean) => void;
}
export declare function ToggleIconButton({ icon, selectedIcon, label, variant, size, selected, defaultSelected, onSelect, onClick, className, onFocus, ...props }: ToggleIconButtonProps): import("react").JSX.Element;
export {};
