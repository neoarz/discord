export interface SystemMessageThanksCardProps {
    /** The name of the person who bought something, written on the card. */
    userName: string;
    /** The URL of their picture, drawn on the card. */
    avatar: string;
}
export declare function SystemMessageThanksCard({ userName, avatar }: SystemMessageThanksCardProps): import("react").JSX.Element;
