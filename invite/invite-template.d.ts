export interface InviteTemplateProps {
    /** The name of the template. */
    name: string;
    /** How many servers were made with it. */
    usageCount: number;
    /** `loading` is while Discord looks the link up, and `expired` is for a link that no longer works. Both hide the other fields. */
    state?: 'open' | 'loading' | 'expired';
    /** Called by the View Template button. */
    onView?: () => void;
    /** Classes for the card. */
    className?: string;
}
export declare function InviteTemplate({ name, usageCount, state, onView, className }: InviteTemplateProps): import("react").JSX.Element;
