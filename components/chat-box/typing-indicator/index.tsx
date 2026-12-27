import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface TypingIndicatorProps {
  /** Who is typing. Up to three names are written out, more become Several people. With no names the line is empty but keeps its height. */
  userNames?: readonly string[];
  /** Drawn at the right end, usually a TypingIndicatorSlowmode. */
  children?: ReactNode;
  /** Classes for the row. */
  className?: string;
}

const DOT_DELAYS = ['-480ms', '-330ms', '-180ms'] as const;
const MOST_NAMES = 3;
const DOTS_WIDTH = 56;

export function TypingIndicator({ userNames = [], children, className }: TypingIndicatorProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fullRef = useRef<HTMLSpanElement>(null);
  const [isTooLong, setIsTooLong] = useState(false);

  useLayoutEffect(() => {
    const [row, full] = [rowRef.current, fullRef.current];
    if (!row || !full) return;
    const observer = new ResizeObserver(() => setIsTooLong(full.scrollWidth + DOTS_WIDTH > row.clientWidth));
    observer.observe(row);
    observer.observe(full);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={cn('flex h-6 pl-4 text-[12px]/[16px] font-medium text-dc-text-subtle', children && 'pr-4', className)}>
      <div ref={rowRef} className="relative flex min-w-0 flex-1 items-center overflow-hidden pl-2">
        {userNames.length > 0 && <span className="flex w-[48.5px] shrink-0 items-center gap-0.5 text-dc-text">
          <svg aria-hidden width={24.5} height={7} fill="currentColor">
            {DOT_DELAYS.map((animationDelay, index) => (
              <circle key={animationDelay} cx={3.5 + index * 8.75} cy={3.5} r={3.5} className="origin-center animate-[dc-typing-dot_1.2s_linear_infinite] [transform-box:fill-box]" style={{ animationDelay }} />
            ))}
          </svg>
        </span>}
        <span aria-live="polite" aria-atomic="true" className="truncate">{userNames.length > 0 && isTooLong && userNames.length <= MOST_NAMES ? <><strong className="font-semibold text-dc-text">Multiple people</strong> are typing...</> : <TypingIndicatorText userNames={userNames} />}</span>
        <span ref={fullRef} aria-hidden className="invisible absolute whitespace-nowrap"><TypingIndicatorText userNames={userNames} /></span>
      </div>
      {children}
    </div>
  );
}

export interface TypingIndicatorSlowmodeProps {
  /** How often members can write, such as `10 seconds`. It is only in the tooltip. */
  interval: string;
  /** The time until you can write again, such as `0:07`. It does not count down. Without it the line says that slowmode is enabled. */
  remaining?: string;
  /** Says Slowmode Immune in place of the time, for a member who does not have to wait. */
  immune?: boolean;
  /** Makes the text red, as after pressing Enter too early. */
  emphasized?: boolean;
}

export function TypingIndicatorSlowmode({ interval, remaining, immune, emphasized }: TypingIndicatorSlowmodeProps) {
  return (
    <Tooltip label={`Slowmode is enabled. Members can send one message every ${interval}.`}>
      <span tabIndex={0} className={cn('dc-focus-ring ml-auto flex shrink-0 items-center gap-1 rounded-[4px] py-[3px] pl-2 whitespace-nowrap tabular-nums transition-colors duration-200', emphasized ? 'text-dc-text-feedback-critical' : 'text-dc-text-muted')}>
        <Icon name="timer" size={12} className="ml-1 shrink-0" />
        {immune ? 'Slowmode Immune' : (remaining ?? 'Slowmode is enabled.')}
      </span>
    </Tooltip>
  );
}

export interface TypingIndicatorTextProps {
  /** Who is typing. With no names nothing is drawn. */
  userNames: readonly string[];
}

export function TypingIndicatorText({ userNames }: TypingIndicatorTextProps) {
  if (userNames.length === 0) return null;
  if (userNames.length > MOST_NAMES) return <><strong className="font-semibold text-dc-text">Several people</strong> are typing...</>;
  return (
    <>
      {userNames.map((name, index) => (
        <span key={name}>
          {index > 0 && separator(index, userNames.length)}
          <strong className="font-semibold text-dc-text">{name}</strong>
        </span>
      ))}
      {userNames.length === 1 ? ' is typing...' : ' are typing...'}
    </>
  );
}

function separator(index: number, count: number): string {
  if (index < count - 1) return ', ';
  return count > 2 ? ', and ' : ' and ';
}
