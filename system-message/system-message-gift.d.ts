import type { User } from '../avatar/index.js';
export interface SystemMessageGiftCardProps {
    /** The friend. Only their picture is shown. */
    user: User;
    /** The URL of your picture, small over the corner of theirs. */
    avatar: string;
    /** How many years you have been friends. */
    years: number;
    /** Called when you click a button. */
    onAction?: (action: 'gif' | 'gift') => void;
}
export declare function SystemMessageGiftCard({ user, avatar, years, onAction }: SystemMessageGiftCardProps): import("react").JSX.Element;
