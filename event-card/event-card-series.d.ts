import { type EventCardStatusProps } from './event-card-status.js';
export interface EventCardOccurrence extends Pick<EventCardStatusProps, 'time' | 'state'> {
    /** Keeps the background on, for the date that is open. */
    readonly selected?: boolean;
}
export interface EventCardSeriesProps {
    /** The dates, one row for each. Every `time` must be different. */
    occurrences: readonly EventCardOccurrence[];
    /** Gives the list a height of 148 pixels and lets it scroll, as on a card. */
    scrollable?: boolean;
    /** Draws the "View future events" link, when there are more dates than these. */
    expandable?: boolean;
    /** Called by a click on a date. A canceled one cannot be clicked. */
    onSelect?: (occurrence: EventCardOccurrence) => void;
    /** Called by the button with three dots beside a date. */
    onMore?: (occurrence: EventCardOccurrence) => void;
    /** Called by the "View future events" link. */
    onExpand?: () => void;
}
export declare function EventCardSeries({ occurrences, scrollable, expandable, onSelect, onMore, onExpand }: EventCardSeriesProps): import("react").JSX.Element;
