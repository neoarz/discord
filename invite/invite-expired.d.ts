export interface InviteExpiredProps {
    /** You sent the invite. It changes the wording. */
    own?: boolean;
    /** Says that you are banned from the server. It has no effect with `own`. */
    banned?: boolean;
    /** Why an invite that is not expired could not be accepted, such as a full server. It replaces the words `Invalid Invite` and the advice. */
    error?: {
        /** The red line, such as `This server is currently full.` */
        readonly title: string;
        /** The line below it, such as `Please try again later.` */
        readonly description: string;
    };
    /** Classes for the card. */
    className?: string;
}
export declare function InviteExpired({ own, banned, error, className }: InviteExpiredProps): import("react").JSX.Element;
export declare const EXPIRED_TITLE_CLASS = "font-semibold whitespace-normal text-dc-text-feedback-critical";
export declare function InviteExpiredIcon(): import("react").JSX.Element;
export declare function InviteResolving({ className }: {
    /** Classes for the card. */
    className?: string;
}): import("react").JSX.Element;
export declare function InviteSkeleton(): import("react").JSX.Element;
