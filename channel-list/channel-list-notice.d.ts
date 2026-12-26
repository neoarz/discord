import type { User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
export interface ChannelListNoticeProps {
    /** The name of the event, or the topic of the stage. */
    title: string;
    /** `live` is for a stage or a voice channel, and `happening` for an event somewhere else. `upcoming` has no green dot, but a line for the time. */
    status?: 'live' | 'happening' | 'upcoming';
    /** When it starts. Only drawn while `status` is `upcoming`. */
    time?: string;
    /** The channel or the place. */
    location: string;
    /** The icon before the place, such as `stage` for a stage. */
    locationIcon?: IconName;
    /** How many people listen to the stage. */
    audience?: number;
    /** The people who speak, or who are in the voice channel. The first three are drawn. */
    people?: readonly User[];
    /** The text beside the pictures of `people`, such as "alex and 3 others". */
    peopleText?: string;
    /** The text of the button, such as "Listen In", "Join" or "Event Details". Without it there is no button. An `upcoming` one always has "Interested". */
    buttonLabel?: string;
    /** You want to go to the `upcoming` event. The button is then gray with a check. */
    interested?: boolean;
    /** Called by the button (`join`), by the name of an `upcoming` event (`open`) and by the X (`close`). */
    onAction?: (action: 'join' | 'open' | 'close') => void;
}
export declare function ChannelListNotice({ title, status, time, location, locationIcon, audience, people, peopleText, buttonLabel, interested, onAction }: ChannelListNoticeProps): import("react").JSX.Element;
