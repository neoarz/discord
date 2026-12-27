import type { EventCardState } from './event-card-status.js';
export type EventCardAction = 'edit' | 'share' | 'copy-link' | 'join' | 'join-server' | 'interested' | 'start' | 'end' | 'confirm-age' | 'location';
export type EventCardLocationType = 'voice' | 'stage' | 'external';
export interface EventCardActionsProps {
    /** People can join a live voice or Stage event. */
    state?: EventCardState;
    /** Where it takes place: a voice channel, a stage, or somewhere else. It sets the icon, and `external` has no button to join. */
    locationType?: EventCardLocationType;
    /** You are in the channel of the event, so the join button reads "Go To Channel". The card gets a green edge. */
    joined?: boolean;
    /** Turns the Interested button green, with a check. */
    interested?: boolean;
    /** You can start the event or end a live external event. */
    editable?: boolean;
    /** The event is within the start window. Defaults to true for `soon`. */
    canStart?: boolean;
    /** Draws Share in place of Copy Link, for a channel everyone can see. */
    shareable?: boolean;
    /** You may not connect to the channel, so the join button cannot be clicked. An `external` event ignores it. */
    locked?: boolean;
    /** You look at a server you have not joined: draws Join Server in place of Interested. */
    visiting?: boolean;
    /** Their height: 32 or 40 pixels. */
    size?: 'sm' | 'md';
    /** Called by each button with its action, such as `share` or `interested`. */
    onSelect?: (action: EventCardAction) => void;
}
export declare function EventCardActions({ state, locationType, joined, interested, editable, canStart, shareable, locked, visiting, size, onSelect }: EventCardActionsProps): import("react").JSX.Element;
