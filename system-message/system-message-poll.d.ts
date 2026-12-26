export interface SystemMessagePollCardProps {
    /** The winning answer. Leave it out for a tie, or when nobody voted. */
    answer?: string;
    /** The emoji of the winning answer, in a square at the left: a character, or the URL of a custom one. */
    emoji?: string;
    /** The share of the votes, from 0 to 100. Leave it out when nobody voted. */
    percent?: number;
    /** Called by "View Poll". */
    onView?: () => void;
}
export declare function SystemMessagePollCard({ answer, emoji, percent, onView }: SystemMessagePollCardProps): import("react").JSX.Element;
