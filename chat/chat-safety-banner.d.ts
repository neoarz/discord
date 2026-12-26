import type { ReactNode } from 'react';
export interface ChatSafetyBannerProps {
    /** The bold first line. */
    title: string;
    /** The URL of a 32 pixel picture at the left. Without it there is a shield. */
    image?: string;
    /** Buttons between the text and the close button, such as Safety Tips. */
    actions?: ReactNode;
    /** Called by the close button. The banner stays until you remove it. */
    onClose?: () => void;
    /** The warning below the title. */
    children: ReactNode;
    /** Classes for the banner. */
    className?: string;
}
/** A warning about the other person in a direct message. Put it after the ChannelHeader in `header` of a Chat. */
export declare function ChatSafetyBanner({ title, image, actions, onClose, children, className }: ChatSafetyBannerProps): import("react").JSX.Element;
