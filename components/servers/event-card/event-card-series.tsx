import { cn } from '#utils';
import { Button } from '#components/button';
import { TextButton } from '#components/text-button';
import { EventCardStatus, type EventCardStatusProps } from './event-card-status';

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

export function EventCardSeries({ occurrences, scrollable, expandable = true, onSelect, onMore, onExpand }: EventCardSeriesProps) {
  return (
    <div className="flex flex-col px-3 pt-1 pb-3 font-dc">
      <h3 className="mb-2 ml-1 text-[14px]/[18px] font-medium text-dc-text-strong">Events in series</h3>
      <div className={cn('flex flex-col', scrollable && 'dc-scrollbar-thin -m-1 h-[148px] overflow-y-auto p-1')}>
        {occurrences.map((occurrence) => {
          const isCanceled = occurrence.state === 'canceled';
          return (
            <div key={occurrence.time} onClick={(event) => event.stopPropagation()} className={cn('relative flex items-center justify-between rounded-[4px] px-1 py-0.5', occurrence.selected ? 'bg-dc-background-mod-normal' : !isCanceled && 'hover:bg-dc-background-mod-subtle')}>
              <button type="button" aria-label={isCanceled ? `${occurrence.time}, Canceled` : occurrence.time} aria-disabled={isCanceled} className="dc-focus-ring absolute inset-0 cursor-pointer rounded-[4px] aria-disabled:cursor-default" onClick={() => !isCanceled && onSelect?.(occurrence)} />
              <EventCardStatus time={occurrence.time} state={occurrence.state} className="flex-1" />
              {isCanceled && <span className="mr-2 self-start text-[14px]/[18px] font-semibold text-dc-text-feedback-critical">Canceled</span>}
              <Button size="sm" icon="more-horizontal" label={`More options, ${occurrence.time}`} onClick={() => onMore?.(occurrence)} />
            </div>
          );
        })}
        {expandable && <div className="flex justify-center pt-2"><TextButton onClick={onExpand}>View future events</TextButton></div>}
      </div>
    </div>
  );
}
