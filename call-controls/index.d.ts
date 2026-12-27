import { type ComponentProps, type ReactNode } from 'react';
import { type IconName } from '../icon/index.js';
/** Holds CallControlsSections and wide CallControlsButtons side by side. */
export declare function CallControls({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
export declare function CallControlsSection({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
declare const VARIANTS: {
    readonly default: "text-white dc-hover:bg-white/10";
    readonly active: "bg-white/10 text-white";
    readonly success: "bg-dc-opacity-green-12 text-dc-green-300 dc-hover:bg-dc-opacity-green-24 active:bg-dc-opacity-green-36";
    readonly danger: "bg-dc-opacity-red-12 text-dc-red-400 dc-hover:bg-dc-opacity-red-16 active:bg-dc-opacity-red-24";
    readonly join: "bg-dc-green-360 text-white";
    readonly disconnect: "bg-dc-control-critical-primary-background text-dc-control-critical-primary-text dc-hover:bg-dc-control-critical-primary-background-hover active:bg-dc-control-critical-primary-background-active";
};
export interface CallControlsButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
    /** The picture on the button. The arrow of a camera or a microphone is named after it, such as "More Camera Options". */
    icon: IconName;
    /** The tooltip and accessible name. Say what a click does, such as "Mute". */
    label: string;
    /** The color, chosen by the state of what the button controls. */
    variant?: keyof typeof VARIANTS;
    /** A ContextMenu, opened by an arrow beside the button. The button itself still calls `onClick`. */
    menu?: ReactNode;
    /** Keeps the menu open, for screenshots. */
    open?: boolean;
    /** Draws a larger button with its own border, to stand outside of a section, as Disconnect does. With `menu`, a box in the color of `variant` holds the button and its arrow. */
    wide?: boolean;
    /** Draws it as if the pointer is over it, for screenshots. */
    hovered?: boolean;
}
export declare function CallControlsButton({ icon, label, variant, menu, open, wide, hovered, className, onClick, onContextMenu, ...props }: CallControlsButtonProps): import("react").JSX.Element;
export {};
