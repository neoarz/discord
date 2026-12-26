import type { ReactNode } from 'react';
export interface SystemMessageNitroCardProps {
    /** The text, such as why Nitro would help here. */
    children: ReactNode;
    /** Called by "Get Nitro". */
    onGetNitro?: () => void;
}
export declare function SystemMessageNitroCard({ children, onGetNitro }: SystemMessageNitroCardProps): import("react").JSX.Element;
export type SystemMessageTrialAction = 'learn-more' | 'select-friends' | 'start-trial';
export interface SystemMessageTrialCardProps {
    /** The other person: your friend who sent the trial, or the one you sent it to. */
    userName: string;
    /** You sent the trial. */
    own?: boolean;
    /** The trial can no longer be started. */
    expired?: boolean;
    /** The friend you sent it to has Nitro already. Needs `own`. */
    hasNitro?: boolean;
    /** The text after "Start Trial", such as `Expires in 2 days`. */
    expires?: string;
    /** Called when you click the link or the button. */
    onAction?: (action: SystemMessageTrialAction) => void;
}
export declare function SystemMessageTrialCard({ userName, own, expired, hasNitro, expires, onAction }: SystemMessageTrialCardProps): import("react").JSX.Element;
