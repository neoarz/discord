declare const STATES: {
    readonly scheduled: {
        readonly icon: "calendar";
        readonly iconClass: "text-dc-text-brand";
        readonly textClass: "text-dc-text";
    };
    readonly new: {
        readonly icon: "calendar";
        readonly iconClass: "";
        readonly textClass: "text-dc-text";
    };
    readonly soon: {
        readonly icon: "calendar";
        readonly iconClass: "text-dc-text-brand";
        readonly textClass: "text-dc-text-brand";
    };
    readonly live: {
        readonly icon: "calendar";
        readonly iconClass: "text-dc-text-feedback-positive";
        readonly textClass: "text-dc-text-feedback-positive";
    };
    readonly over: {
        readonly icon: "clock";
        readonly iconClass: "text-dc-text-brand";
        readonly textClass: "text-dc-text";
    };
    readonly canceled: {
        readonly icon: "calendar";
        readonly iconClass: "text-dc-text-feedback-critical";
        readonly textClass: "text-dc-text";
    };
};
export type EventCardState = keyof typeof STATES;
export interface EventCardStatusProps {
    /** The text beside the icon, as you want it written, such as `Fri Dec 25th · 8:00 PM`, `Starting in 10m` or `Live Now`. */
    time: string;
    /** When it ends, after `time`, such as `11:00 PM`. A `live` event writes "Ends" before it. */
    endTime?: string;
    /** The tooltip of the time, for a text such as `Starting in 10m` that does not say when. */
    startTime?: string;
    /** Sets the icon and the color of the time. */
    state?: EventCardState;
    /** A small line under the time, such as `Repeats every Friday`. */
    recurrence?: string;
    /** Classes for the icon and the time together. */
    className?: string;
}
export declare function EventCardStatus({ time, endTime, startTime, state, recurrence, className }: EventCardStatusProps): import("react").JSX.Element;
export {};
