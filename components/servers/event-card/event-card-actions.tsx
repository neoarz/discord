import { useEffect, useState } from 'react';
import { Button } from '#components/button';
import type { EventCardState } from './event-card-status';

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

export function EventCardActions({ state, locationType = 'voice', joined, interested, editable, canStart = state === 'soon', shareable, locked, visiting, size = 'sm', onSelect }: EventCardActionsProps) {
  const [isCopied, setIsCopied] = useState(false);
  const isLive = state === 'live';
  const joinLabel = joined ? 'Go To Channel' : locationType === 'voice' ? 'Join' : 'Listen In';

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 1000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  function copyLink() {
    setIsCopied(true);
    onSelect?.('copy-link');
  }

  return (
    <>
      {shareable ? (
        <Button variant="secondary" size={size} icon="share" aria-label="Share Link" onClick={() => onSelect?.('share')}>Share</Button>
      ) : (
        <Button variant="secondary" size={size} icon={isCopied ? 'checkmark-large' : 'link'} disabled={isCopied} onClick={copyLink}>{isCopied ? 'Copied' : 'Copy Link'}</Button>
      )}
      {isLive && locationType !== 'external' && <Button size={size} variant="success" disabled={locked} onClick={() => onSelect?.('join')}>{locked ? 'Channel Locked' : joinLabel}</Button>}
      {visiting && <Button size={size} variant="success" onClick={() => onSelect?.('join-server')}>Join Server</Button>}
      {!visiting && !isLive && (
        <Button size={size} variant={interested ? 'success' : 'secondary'} icon={interested ? 'checkmark-large' : 'bell'} aria-pressed={interested} onClick={() => onSelect?.('interested')}>Interested</Button>
      )}
      {editable && isLive && locationType === 'external' && <Button variant="secondary" size={size} onClick={() => onSelect?.('end')}>End Event</Button>}
      {editable && canStart && !isLive && state !== 'canceled' && state !== 'over' && <Button size={size} variant="primary" onClick={() => onSelect?.('start')}>Start</Button>}
    </>
  );
}
