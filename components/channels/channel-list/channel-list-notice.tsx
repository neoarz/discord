import type { User } from '#components/avatar';
import { AvatarPile } from '#components/avatar-pile';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';

const HEADINGS = { live: 'Live Now', happening: 'Happening Now' } as const;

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

export function ChannelListNotice({ title, status = 'live', time = 'Starting soon', location, locationIcon = 'location', audience, people = [], peopleText, buttonLabel, interested, onAction }: ChannelListNoticeProps) {
  const isUpcoming = status === 'upcoming';
  const line = 'flex items-center gap-1 text-[12px]/[16px] whitespace-nowrap text-dc-text-muted';
  const close = <button type="button" aria-label="Close" className="dc-focus-ring ml-auto flex w-5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-dc-icon-muted" onClick={() => onAction?.('close')}><Icon name="x-small" size={16} /></button>;
  return (
    <section aria-label={title} className="grid gap-2 border-b border-dc-border-subtle px-4 py-2 font-dc">
      {isUpcoming ? (
        <div className="flex items-center">
          <button type="button" className="dc-focus-ring line-clamp-2 min-w-0 cursor-pointer rounded-[4px] text-left text-[16px]/[20px] font-semibold text-dc-text-strong hover:underline hover:[text-underline-position:under]" onClick={() => onAction?.('open')}>{title}</button>
          {close}
        </div>
      ) : (
        <>
          <div className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-dc-green-360" />
            <span className="text-[12px]/[16px] font-semibold text-dc-text-feedback-positive">{HEADINGS[status]}</span>
            {close}
          </div>
          <h3 className="-mt-1 line-clamp-2 text-[14px]/[18px] font-semibold text-dc-text-strong">{title}</h3>
        </>
      )}
      {isUpcoming && <div className={line}><Icon name="calendar" size={16} className="shrink-0" /><span className="truncate text-dc-text">{time}</span></div>}
      <div className={line}>
        <Icon name={locationIcon} size={16} className="shrink-0" />
        <span className="truncate">{location}</span>
        {audience !== undefined && <><span>•</span><Icon name="headphones" size={14} className="shrink-0" /><span>{audience} in audience</span></>}
      </div>
      {people.length > 0 && <div className={line}><AvatarPile users={people.slice(0, 3)} max={3} size={16} className="shrink-0" /><span className="truncate">{peopleText}</span></div>}
      {isUpcoming ? (
        <Button size="sm" variant={interested ? 'secondary' : 'primary'} icon={interested ? 'checkmark-large' : 'bell'} onClick={() => onAction?.('join')}>Interested</Button>
      ) : (
        buttonLabel && <Button size="sm" variant="success" onClick={() => onAction?.('join')}>{buttonLabel}</Button>
      )}
    </section>
  );
}
