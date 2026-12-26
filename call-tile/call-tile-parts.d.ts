import type { ReactNode } from 'react';
import type { User } from '../avatar/index.js';
export declare function CallTileName({ user, children }: {
    user: User;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare function CallTileHelpLink({ article, children }: {
    article: string;
    children: string;
}): import("react").JSX.Element;
interface CallTileMessageProps {
    title: ReactNode;
    image?: string;
    errorCode?: number;
    action?: string;
    onAction?: () => void;
    children?: ReactNode;
}
export declare function CallTileMessage({ title, image, errorCode, action, onAction, children }: CallTileMessageProps): import("react").JSX.Element;
export {};
