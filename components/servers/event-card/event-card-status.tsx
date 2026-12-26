import { cn } from '#utils';
import { Badge } from '#components/badge';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const STATES = {
  scheduled: { icon: 'calendar', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text' },
  new: { icon: 'calendar', iconClass: '', textClass: 'text-dc-text' },
  soon: { icon: 'calendar', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text-brand' },
  live: { icon: 'calendar', iconClass: 'text-dc-text-feedback-positive', textClass: 'text-dc-text-feedback-positive' },
  over: { icon: 'clock', iconClass: 'text-dc-text-brand', textClass: 'text-dc-text' },
  canceled: { icon: 'calendar', iconClass: 'text-dc-text-feedback-critical', textClass: 'text-dc-text' },
} as const satisfies Record<string, { icon: IconName; iconClass: string; textClass: string }>;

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

export function EventCardStatus({ time, endTime, startTime, state = 'scheduled', recurrence, className }: EventCardStatusProps) {
  const { icon, iconClass, textClass } = STATES[state];
  const isLive = state === 'live';
  const content = (
    <div className={cn('flex min-w-0 font-dc', recurrence ? 'items-start' : 'items-center', className)}>
      {state === 'new' ? <span className="mr-2 inline-flex h-5 shrink-0 items-center"><Badge variant="primary">New</Badge></span> : <Icon name={icon} size={20} className={cn('shrink-0', iconClass)} />}
      <div className="ml-2 min-w-0">
        <div className={cn('text-[14px]/[18px] font-semibold', isLive && endTime ? 'text-dc-text' : textClass)}>
          {isLive && endTime ? <><span className={textClass}>{time}</span>{` — Ends ${endTime}`}</> : [time, endTime].filter(Boolean).join(' — ')}
        </div>
        {recurrence && <div className="text-[12px]/[16px] text-dc-text">{recurrence}</div>}
      </div>
    </div>
  );
  return startTime ? <Tooltip label={startTime} side="right">{content}</Tooltip> : content;
}
