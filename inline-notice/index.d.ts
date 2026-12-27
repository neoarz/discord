import { type ComponentProps, type ReactNode } from 'react';
declare const VARIANTS: {
    readonly info: {
        readonly label: "Info";
        readonly icon: "circle-information";
        readonly iconClass: "text-dc-icon-feedback-info";
        readonly boxClass: "border-dc-inlinenotice-border-info bg-dc-background-feedback-mod-info";
    };
    readonly success: {
        readonly label: "Success";
        readonly icon: "circle-check";
        readonly iconClass: "text-dc-icon-feedback-positive";
        readonly boxClass: "border-dc-inlinenotice-border-positive bg-dc-background-feedback-mod-positive";
    };
    readonly warning: {
        readonly label: "Warning";
        readonly icon: "warning";
        readonly iconClass: "text-dc-icon-feedback-warning";
        readonly boxClass: "border-dc-inlinenotice-border-warning bg-dc-background-feedback-mod-warning";
    };
    readonly danger: {
        readonly label: "Error";
        readonly icon: "circle-error";
        readonly iconClass: "text-dc-icon-feedback-critical";
        readonly boxClass: "border-dc-inlinenotice-border-critical bg-dc-background-feedback-mod-critical";
    };
};
export interface InlineNoticeProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The color of the box and the icon in it, chosen by what the notice says. */
    variant?: keyof typeof VARIANTS;
    /** Fades out and collapses the notice. */
    hidden?: boolean;
    /** A bold line above the text. */
    title?: string;
    /** A small button on the right. It moves under the text when the notice is narrower than 424 pixels or has a close button. */
    actions?: ReactNode;
    /** Called by the close button, shown only when this is set. Remove the notice yourself. */
    onClose?: () => void;
}
/** A colored box inside a page or a modal. The bar on top of the window is a Notice. */
export declare function InlineNotice({ variant, hidden, title, actions, onClose, className, children, ...props }: InlineNoticeProps): import("react").JSX.Element;
export {};
