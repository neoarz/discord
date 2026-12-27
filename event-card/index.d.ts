import { type User } from '../avatar/index.js';
import { type EventCardActionsProps } from './event-card-actions.js';
import { type EventCardOccurrence } from './event-card-series.js';
import { type EventCardStatusProps } from './event-card-status.js';
export { EventCardActions, type EventCardAction, type EventCardActionsProps, type EventCardLocationType } from './event-card-actions.js';
export { EventCardSeries, type EventCardOccurrence, type EventCardSeriesProps } from './event-card-series.js';
export { EventCardStatus, type EventCardState, type EventCardStatusProps } from './event-card-status.js';
export interface EventCardProps extends Omit<EventCardStatusProps, 'className'>, Omit<EventCardActionsProps, 'size' | 'state'> {
    /** The large line. It is cut off when it does not fit. */
    title: string;
    /** The text under the title, in Discord Markdown, cut off after four lines. */
    description?: string;
    /** The URL of a wide picture over the top. */
    image?: string;
    /** Previews use a 164px banner. List cards use a 120px thumbnail. */
    imagePlacement?: 'thumbnail' | 'banner';
    /** The speaking restriction shown below a Stage description. */
    ageNotice?: 'teen' | 'confirm';
    /** Who made the event. Their picture is drawn, and the tooltip shows the name. */
    user?: User;
    /** The number of people beside the picture of `user`. */
    interestedCount?: number;
    /** The name of the channel. For an `external` event it is an address, in Discord Markdown. */
    location: string;
    /** Adds a lock to the icon of the channel, for one that not everyone can see. */
    private?: boolean;
    /** The people on stage. They are drawn only while `state` is `live`, five at most. */
    speakers?: readonly User[];
    /** How many people are on stage, when `speakers` does not have them all. The others are drawn as `+2 Speakers`. */
    speakerCount?: number;
    /** The next dates of an event that repeats, in a list that scrolls. */
    occurrences?: readonly EventCardOccurrence[];
    /** Show the link under the dates when more events are available. */
    expandable?: boolean;
    /** Hides the buttons, for a preview. */
    readOnly?: boolean;
    /** Classes for the card. */
    className?: string;
    /** Called by a click on the card or its title, but not on its buttons. */
    onClick?: () => void;
    /** Called by a click on one of the `occurrences`. A canceled one cannot be clicked. */
    onSelectOccurrence?: (occurrence: EventCardOccurrence) => void;
    /** Called by the button with three dots beside one of the `occurrences`. */
    onMoreOccurrence?: (occurrence: EventCardOccurrence) => void;
    /** Called by the "View future events" link under the `occurrences`. */
    onExpand?: () => void;
}
export declare function EventCard({ title, description, image, user, interestedCount, location, locationType, private: isPrivate, speakers, speakerCount, occurrences, expandable, readOnly, imagePlacement, ageNotice, className, onClick, onSelectOccurrence, onMoreOccurrence, onExpand, time, endTime, startTime, state, recurrence, ...actions }: EventCardProps): import("react").JSX.Element;
export declare function EventCardInterested({ count }: {
    /** The number in the sentence. One gives "1 person is interested". */
    count: number;
}): import("react").JSX.Element;
