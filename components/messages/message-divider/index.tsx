import type { ComponentProps } from 'react';
import { cn } from '#utils';

export interface MessageDividerProps extends ComponentProps<'div'> {
  /** Makes the line red and adds a NEW badge at the right end. */
  unread?: boolean;
}

export function MessageDivider({ unread, className, children, ...props }: MessageDividerProps) {
  const date = typeof children === 'string' ? children : undefined;
  const label = unread ? (date ? `new, ${date}` : 'new') : date;
  return (
    <div
      role="separator"
      aria-label={label}
      className={cn(
        'pointer-events-none relative z-1 mt-6 mr-3.5 mb-2 ml-4 flex h-0 items-center justify-center border-t border-dc-border-subtle',
        unread && 'border-dc-background-feedback-notification',
        unread && !children && 'my-1 [&:has(+[data-discord-group])]:top-2 [&:has(+[data-discord-group])]:mt-0 [&:has(+[data-discord-group])]:-mb-px',
        className,
      )}
      {...props}
    >
      {children && (
        <span className={cn('-mt-px flex-none rounded-[8px] bg-dc-background-base-lower px-1 py-0.5 text-[12px]/[13px] font-semibold text-dc-text-muted', unread && 'text-dc-background-feedback-notification')}>
          {children}
        </span>
      )}
      {unread && (
        <span className="absolute -top-[7px] right-0 flex h-[13px] items-center rounded-r-[4px] bg-dc-background-feedback-notification pr-1 pl-px text-[10px]/[9px] font-bold text-white uppercase">
          <svg className="absolute top-0 -left-2 text-dc-background-feedback-notification" width="8" height="13" viewBox="0 0 8 13" fill="currentColor" stroke="currentColor" aria-hidden>
            <path d="M8.16639 0.5H9C10.933 0.5 12.5 2.067 12.5 4V9C12.5 10.933 10.933 12.5 9 12.5H8.16639C7.23921 12.5 6.34992 12.1321 5.69373 11.4771L0.707739 6.5L5.69373 1.52292C6.34992 0.86789 7.23921 0.5 8.16639 0.5Z" />
          </svg>
          New
        </span>
      )}
    </div>
  );
}
