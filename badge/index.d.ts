import type { ComponentProps } from 'react';
import { type IconName } from '../icon/index.js';
declare const VARIANTS: {
    readonly primary: "bg-dc-badge-primary-background text-dc-badge-primary-text";
    readonly secondary: "bg-dc-badge-secondary-background text-dc-badge-secondary-text";
    readonly success: "bg-dc-badge-success-background text-dc-badge-success-text";
    readonly warning: "bg-dc-badge-warning-background text-dc-badge-warning-text";
    readonly danger: "bg-dc-badge-critical-background text-dc-badge-critical-text";
    readonly notification: "bg-dc-badge-notification-background text-dc-badge-notification-text";
    readonly expressive: "bg-dc-badge-expressive-background text-dc-badge-expressive-text";
    readonly inverted: "bg-dc-badge-inverted-background text-dc-badge-inverted-text";
    readonly nitro: "bg-linear-to-r/srgb from-dc-badge-premium-background-gradient-start via-dc-badge-premium-background-gradient-mid to-dc-badge-premium-background-gradient-end text-dc-badge-premium-text";
    readonly common: "border border-dc-badge-common-border bg-dc-badge-common-background text-dc-badge-common-text";
    readonly rare: readonly ["border border-transparent before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:bg-[linear-gradient(-78deg,var(--dc-ring-start),var(--dc-ring-end))] before:p-px before:content-[''] before:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]", "bg-dc-badge-rare-background text-dc-badge-rare-text [--dc-ring-end:var(--dc-badge-rare-border-gradient-end)] [--dc-ring-start:var(--dc-badge-rare-border-gradient-start)]"];
    readonly epic: readonly ["border border-transparent before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:bg-[linear-gradient(-78deg,var(--dc-ring-start),var(--dc-ring-end))] before:p-px before:content-[''] before:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]", "bg-dc-badge-epic-background text-dc-badge-epic-text [--dc-ring-end:var(--dc-badge-epic-border-gradient-end)] [--dc-ring-start:var(--dc-badge-epic-border-gradient-start)]"];
    readonly mythic: readonly ["border border-transparent before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:bg-[linear-gradient(-78deg,var(--dc-ring-start),var(--dc-ring-end))] before:p-px before:content-[''] before:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]", "bg-dc-badge-mythic-background text-dc-badge-mythic-text [--dc-ring-end:var(--dc-badge-mythic-border-gradient-end)] [--dc-ring-start:var(--dc-badge-mythic-border-gradient-start)]"];
};
export interface BadgeProps extends ComponentProps<'span'> {
    /** The color, chosen by what the word means. */
    variant?: keyof typeof VARIANTS;
    /** A 12 pixel icon before the text. */
    icon?: IconName;
}
export declare function Badge({ variant, icon, className, children, ...props }: BadgeProps): import("react").JSX.Element;
export {};
