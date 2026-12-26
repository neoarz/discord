import type { ReactNode } from 'react';
export interface EmbedStoreProps {
    /** The name of the app, in the small line at the top. */
    appName: string;
    /** The round picture of the app. */
    iconUrl?: string;
    /** The bold line, such as `bored Store` or the name of the item. */
    title: string;
    /** The line under it, such as `2 Subscriptions, 1 Item`. */
    description?: ReactNode;
    /** The Buttons at the right, such as Open Store. */
    children?: ReactNode;
    /** Called by the link button at the top, and by the picture. */
    onAction?: (action: 'copy-link' | 'open') => void;
}
export declare function EmbedStore({ appName, iconUrl, title, description, children, onAction }: EmbedStoreProps): import("react").JSX.Element;
