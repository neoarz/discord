import { type ComponentProps } from 'react';
export interface ActionRowProps extends ComponentProps<'div'> {
    /** A failed action, such as `This interaction failed`, under the buttons. */
    error?: string;
}
export declare function ActionRow({ className, children, error, ...props }: ActionRowProps): import("react").JSX.Element | null;
