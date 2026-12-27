import { Fragment } from 'react';
import { cn } from '#utils';

const GROUPS = [
  { nameWidth: 96, nameOpacity: 0.14, lineWidths: [260, 180] },
  { nameWidth: 112, nameOpacity: 0.18, lineWidths: [140, 300, 210] },
  { nameWidth: 84, nameOpacity: 0.11, lineWidths: [230] },
  { nameWidth: 104, nameOpacity: 0.16, lineWidths: [310, 160, 270, 130] },
] as const;

export interface ChatSkeletonProps {
  /** How many people seem to have written. Every second group has a picture below its lines. */
  groupCount?: number;
  /** Draws lines without pictures of people, for compact messages. */
  compact?: boolean;
  /** Classes for the outer box. */
  className?: string;
}

export function ChatSkeleton({ groupCount = GROUPS.length, compact, className }: ChatSkeletonProps) {
  const groups = Array.from({ length: groupCount }, (_, index) => GROUPS[index % GROUPS.length] ?? GROUPS[0]);
  return (
    <div aria-hidden className={className}>
      {groups.map(({ nameWidth, nameOpacity, lineWidths }, index) => (
        <div key={index} className={cn('relative pr-4', compact ? 'pl-[70px]' : 'mt-4 pl-[72px]')}>
          {!compact && <span className="absolute top-1 left-4 size-10 rounded-full bg-dc-text opacity-8" />}
          {!compact && <Line blobs={[{ width: nameWidth, opacity: nameOpacity }]} />}
          {lineWidths.map((width, line) => (
            <Fragment key={width}>
              {compact && line === 0 && <span className="absolute top-[6.5px] left-4 h-4 rounded-[8px] bg-dc-text" style={{ width: 50, opacity: 0.05 }} />}
              <Line compact={compact} blobs={compact ? [{ width: nameWidth, opacity: nameOpacity }, { width, opacity: 0.06 }] : [{ width, opacity: 0.06 }]} />
            </Fragment>
          ))}
          {index % 2 === 1 && <div className={cn('py-0.5', compact && 'mt-1')}><div className="mt-0.5 h-30 w-60 rounded-[6px] bg-dc-text opacity-3" /></div>}
        </div>
      ))}
    </div>
  );
}

function Line({ blobs, compact }: { blobs: readonly { width: number; opacity: number }[]; compact?: boolean }) {
  return (
    <div className={cn('flex h-5.5 items-center gap-2 overflow-hidden', compact && 'box-content py-0.5')}>
      {blobs.map((style, index) => <span key={index} className="mt-[3px] h-4 shrink-0 rounded-[8px] bg-dc-text" style={style} />)}
    </div>
  );
}
