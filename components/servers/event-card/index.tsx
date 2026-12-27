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

export function EventCard({
  title, description, image, user, interestedCount = 0, location, locationType = 'voice', private: isPrivate, speakers = [], speakerCount = speakers.length, occurrences, expandable, readOnly, imagePlacement = readOnly ? 'banner' : 'thumbnail', ageNotice, className, onClick, onSelectOccurrence, onMoreOccurrence, onExpand,
  time, endTime, startTime, state, recurrence, ...actions
}: EventCardProps) {
  const hasDates = occurrences && occurrences.length > 0;
  const interest = interestLabel(interestedCount);

  function openFromCard(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && !event.target.closest('button, a')) onClick?.();
  }

  return (
    <article
      aria-label={title}
      className={cn('w-full min-w-0 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher font-dc text-dc-text transition-colors duration-100', actions.joined && 'border-dc-status-positive-background', readOnly || actions.visiting ? 'cursor-default' : 'cursor-pointer', !readOnly && 'hover:bg-dc-background-surface-highest', className)}
      onClick={openFromCard}
    >
      <div className={cn('p-4', hasDates && 'pb-0')}>
        {image && <img className={cn('mb-4 max-w-none rounded-t-[8px] object-cover', imagePlacement === 'banner' ? '-mx-[17px] -mt-[17px] h-41 w-[calc(100%+34px)]' : '-mx-4 -mt-4 h-30 w-[calc(100%+32px)]')} src={image} alt="" />}
        <div className="mb-3 flex flex-wrap gap-1">
          <EventCardStatus time={time} endTime={endTime} startTime={startTime} state={state} recurrence={recurrence} />
          <span className="ml-auto" />
          {user && <Tooltip label={`Created by ${user.name}`}><Avatar role="img" aria-label={user.name} src={user.avatar} size={20} className="mr-2" /></Tooltip>}
          <Tooltip label={interest}>
            <span role="group" aria-label={interest} className="mb-auto flex h-5 shrink-0 items-center rounded-[12px] bg-dc-background-base-lowest px-2 text-[14px]/[18px]"><Icon name="group" size={12} className="mr-1" />{interestedCount}</span>
          </Tooltip>
        </div>
        <button type="button" className="dc-focus-ring block max-w-[min(534px,100%)] cursor-[inherit] truncate rounded-[4px] text-left text-[20px]/[24px] font-medium text-dc-text-strong hover:underline" onClick={onClick}>{title}</button>
        {description && <div className="mt-2 line-clamp-4 max-h-18 overflow-hidden text-[14px]/[18px] font-(--dc-weight-body) whitespace-break-spaces wrap-break-word"><MarkdownInline type="event">{description}</MarkdownInline></div>}
        {state === 'live' && speakerCount > 0 && <EventCardSpeakers users={speakers} count={speakerCount} />}
        <EventCardLine />
        {!readOnly && locationType === 'stage' && ageNotice && (
          <>
            <div className="mt-4 flex items-center gap-1 text-[14px]/[18px] font-medium" onClick={(event) => event.stopPropagation()}>
              <Icon name={ageNotice === 'teen' ? 'circle-information' : 'warning'} size={20} className="shrink-0" />
              {ageNotice === 'teen' ? (
                <span>You are in the teen age group and cannot use the mic or camera in Stages. <a className="text-dc-text-link hover:underline" href="https://support.discord.com/hc/en-us/articles/30326565624343" target="_blank" rel="noreferrer">Learn more</a></span>
              ) : (
                <span>You must confirm you’re an adult to speak on Stages. <button type="button" className="dc-focus-ring cursor-pointer text-dc-text-link hover:underline" onClick={() => actions.onSelect?.('confirm-age')}>Confirm age</button></span>
              )}
            </div>
            <hr className="my-4 box-content h-px border-0 border-t border-dc-border-subtle" />
          </>
        )}
        <div className="flex items-center justify-between overflow-hidden">
          <EventCardLocation name={location} type={locationType} private={isPrivate} editable={actions.editable} locked={actions.locked} visiting={actions.visiting} onClick={() => actions.onSelect?.('location')} />
          {!readOnly && (
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon="more-horizontal" label="Edit" onClick={() => actions.onSelect?.('edit')} />
              <EventCardActions state={state} locationType={locationType} {...actions} />
            </div>
          )}
        </div>
        {hasDates && <EventCardLine />}
      </div>
      {hasDates && <EventCardSeries scrollable expandable={expandable} occurrences={occurrences} onSelect={onSelectOccurrence} onMore={onMoreOccurrence} onExpand={onExpand} />}
    </article>
  );
}

function interestLabel(count: number) {
  return count === 1 ? '1 person is interested' : `${count.toLocaleString('en-US')} people are interested`;
}

export function EventCardInterested({ count }: {
  /** The number in the sentence. One gives "1 person is interested". */
  count: number;
}) {
  return <>{interestLabel(count)}</>;
}

function EventCardLine() {
  return <hr className="-mx-4 mt-4 mb-3 h-px border-0 bg-dc-border-subtle" />;
}

function EventCardLocation({ name, type, private: isPrivate, editable, locked, visiting, onClick }: Pick<EventCardProps, 'private' | 'editable' | 'locked' | 'visiting' | 'onClick'> & { name: string; type: EventCardLocationType }) {
  const external = type === 'external';
  const disabled = !external && locked;
  const icon = (isPrivate ? LOCKED_ICONS : LOCATION_ICONS)[type];
  const canOpen = !external && !disabled;
  const Box = canOpen ? 'button' : 'div';
  const showPrivacy = !external && isPrivate && editable && !locked;
  return (
    <Tooltip label={disabled && visiting ? 'Missing permission to connect.' : null}>
      <Box {...(canOpen && { type: 'button' })} onClick={external ? (event) => event.stopPropagation() : canOpen ? onClick : undefined} className={cn('flex min-w-0 items-center overflow-hidden text-left text-[14px]/[18px]', external ? 'cursor-auto select-text' : disabled ? visiting && 'cursor-not-allowed' : 'dc-focus-ring cursor-pointer rounded-[4px] hover:text-dc-interactive-text-active hover:underline')}>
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
