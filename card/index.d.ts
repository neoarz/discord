import type { ComponentProps } from 'react';
declare const VARIANTS: {
    readonly primary: "bg-dc-card-background text-dc-text";
    readonly success: "bg-dc-background-feedback-mod-positive text-dc-text-feedback-positive";
    readonly warning: "bg-dc-background-feedback-mod-warning text-dc-text-feedback-warning";
    readonly danger: "bg-dc-background-feedback-mod-critical text-dc-text-feedback-critical";
    readonly brand: "bg-dc-background-brand text-dc-text-overlay-dark";
    readonly outline: "text-dc-text";
};
export interface CardProps extends ComponentProps<'div'> {
    /** The color of the box and its text. */
    variant?: keyof typeof VARIANTS;
}
export declare function Card({ variant, className, ...props }: CardProps): import("react").JSX.Element;
export {};
