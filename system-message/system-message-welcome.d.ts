export interface SystemMessageWelcomeCardProps {
    /** The name of the new subscriber, written on the card. */
    userName: string;
    /** The URL of their picture, drawn on the card. */
    avatar: string;
}
export declare function SystemMessageWelcomeCard({ userName, avatar }: SystemMessageWelcomeCardProps): import("react").JSX.Element;
