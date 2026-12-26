import type { MouseEvent, ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { MarkdownInline } from '#components/markdown';
import { Tooltip } from '#components/tooltip';
import { EventCardActions, type EventCardActionsProps, type EventCardLocationType } from './event-card-actions';
import { EventCardSeries, type EventCardOccurrence } from './event-card-series';
import { EventCardStatus, type EventCardStatusProps } from './event-card-status';

export { EventCardActions, type EventCardAction, type EventCardActionsProps, type EventCardLocationType } from './event-card-actions';
export { EventCardSeries, type EventCardOccurrence, type EventCardSeriesProps } from './event-card-series';
export { EventCardStatus, type EventCardState, type EventCardStatusProps } from './event-card-status';

const LOCATION_ICONS = { voice: 'voice-normal', stage: 'stage', external: 'location' } as const satisfies Record<EventCardLocationType, IconName>;
const LOCKED_ICONS = { ...LOCATION_ICONS, voice: 'voice-lock', stage: 'stage-lock' } as const satisfies Record<EventCardLocationType, IconName>;
const MAX_SPEAKERS = 5;

export interface EventCardProps extends Omit<EventCardStatusProps, 'className'>, Omit<EventCardActionsProps, 'size' | 'state'> {
  /** The large line. It is cut off when it does not fit. */
  title: string;
  /** The text under the title, in Discord Markdown, cut off after four lines. */
  description?: string;
  /** The URL of a wide picture over the top. */
  image?: string;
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

export function EventCard({
  title, description, image, user, interestedCount = 0, location, locationType = 'voice', private: isPrivate, speakers = [], speakerCount = speakers.length, occurrences, readOnly, className, onClick, onSelectOccurrence, onMoreOccurrence, onExpand,
  time, endTime, startTime, state, recurrence, ...actions
}: EventCardProps) {
  function openFromCard(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && !event.target.closest('button, a')) onClick?.();
  }

  return (
    <article
      aria-label={title}
      className={cn('w-full min-w-0 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher font-dc text-dc-text transition-colors duration-100', actions.joined && 'border-dc-status-positive-background', readOnly || actions.visiting ? 'cursor-default' : 'cursor-pointer', !readOnly && 'hover:bg-dc-background-surface-highest', className)}
      onClick={openFromCard}
    >
      <div className={cn('p-4', occurrences && 'pb-0')}>
        {image && <img className="-mx-4 -mt-4 mb-4 h-30 w-[calc(100%+32px)] max-w-none rounded-t-[8px] object-cover" src={image} alt="" />}
        <div className="mb-3 flex flex-wrap gap-1">
          <EventCardStatus time={time} endTime={endTime} startTime={startTime} state={state} recurrence={recurrence} />
          <span className="ml-auto" />
          {user && <Tooltip label={`Created by ${user.name}`}><Avatar src={user.avatar} size={20} className="mr-2" /></Tooltip>}
          <Tooltip label={<EventCardInterested count={interestedCount} />}>
            <span className="mb-auto flex h-5 shrink-0 items-center rounded-[12px] bg-dc-background-base-lowest px-2 text-[14px]/[18px]"><Icon name="group" size={12} className="mr-1" />{interestedCount}</span>
          </Tooltip>
        </div>
        <button type="button" className="dc-focus-ring block max-w-[min(534px,100%)] cursor-[inherit] truncate rounded-[4px] text-left text-[20px]/[24px] font-medium text-dc-text-strong hover:underline" onClick={onClick}>{title}</button>
        {description && <div className="mt-2 line-clamp-4 max-h-18 overflow-hidden text-[14px]/[18px] font-(--dc-weight-body) whitespace-break-spaces wrap-break-word"><MarkdownInline type="event">{description}</MarkdownInline></div>}
        {state === 'live' && speakerCount > 0 && <EventCardSpeakers users={speakers} count={speakerCount} />}
        <EventCardLine />
        <div className="flex items-center justify-between overflow-hidden">
          <EventCardLocation name={location} type={locationType} private={isPrivate} editable={actions.editable} locked={actions.locked} onClick={() => actions.onSelect?.('location')} />
          {!readOnly && (
            <div className="flex shrink-0 flex-wrap gap-2">
              {actions.editable && <Button variant="secondary" size="sm" icon="more-horizontal" label="Edit" onClick={() => actions.onSelect?.('edit')} />}
              <EventCardActions state={state} locationType={locationType} {...actions} />
            </div>
          )}
        </div>
        {occurrences && <EventCardLine />}
      </div>
      {occurrences && <EventCardSeries scrollable occurrences={occurrences} onSelect={onSelectOccurrence} onMore={onMoreOccurrence} onExpand={onExpand} />}
    </article>
  );
}

export function EventCardInterested({ count }: {
  /** The number in the sentence. One gives "1 person is interested". */
  count: number;
}) {
  return <>{count === 1 ? '1 person is interested' : `${count.toLocaleString('en-US')} people are interested`}</>;
}

function EventCardLine() {
  return <hr className="-mx-4 mt-4 mb-3 h-px border-0 bg-dc-border-subtle" />;
}

function EventCardLocation({ name, type, private: isPrivate, editable, locked, onClick }: Pick<EventCardProps, 'private' | 'editable' | 'locked' | 'onClick'> & { name: string; type: EventCardLocationType }) {
  const external = type === 'external';
  const disabled = !external && locked;
  const icon = (isPrivate ? LOCKED_ICONS : LOCATION_ICONS)[type];
  const canOpen = !external && !disabled;
  const Box = canOpen ? 'button' : 'div';
  const showPrivacy = !external && isPrivate && editable && !locked;
  return (
    <Tooltip label={disabled ? 'Missing permission to connect.' : null}>
      <Box {...(canOpen && { type: 'button', onClick })} className={cn('flex min-w-0 items-center overflow-hidden text-left text-[14px]/[18px]', external ? 'cursor-auto select-text' : disabled ? 'cursor-not-allowed' : 'dc-focus-ring cursor-pointer rounded-[4px] hover:text-dc-interactive-text-active hover:underline')}>
        <Tooltip label={showPrivacy ? 'Only members who can view this channel can see this event.' : null}>
          <Icon name={icon} size={20} className="mr-1 shrink-0" />
        </Tooltip>
        <span>{external ? <MarkdownInline type="event">{name}</MarkdownInline> : name}</span>
      </Box>
    </Tooltip>
  );
}

function EventCardSpeakers({ users, count }: { users: readonly User[]; count: number }) {
  const shown = users.slice(0, MAX_SPEAKERS);
  const remaining = count - shown.length;
  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {shown.map(({ name, avatar }) => <EventCardSpeaker key={name} name={name}><Avatar src={avatar} size={20} /></EventCardSpeaker>)}
      {remaining > 0 && <EventCardSpeaker name={remaining === 1 ? '+1 Speaker' : `+${remaining} Speakers`}><span className="flex size-5 items-center justify-center rounded-full bg-dc-background-base-lowest"><Icon name="microphone" size={12} /></span></EventCardSpeaker>}
    </div>
  );
}

function EventCardSpeaker({ name, children }: { name: string; children: ReactNode }) {
  return <div className="flex min-w-0 items-center gap-2 text-[14px]/[18px]">{children}<span className="max-w-30 truncate">{name}</span></div>;
}
