import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const TYPES = {
  app: { label: 'App' },
  official: { label: 'Official' },
  server: { label: 'Server' },
  'original-poster': { label: 'OP', className: 'mt-[2.5px] bg-dc-brand-260 text-dc-brand-560' },
  staff: { label: 'Discord Staff' },
  'not-staff': { label: 'Not Staff', className: 'bg-dc-notice-background-warning text-dc-notice-text-warning' },
} as const satisfies Record<string, { label: string; className?: string }>;

/** Children stand before the word of the tag. */
export interface AppTagProps extends ComponentProps<'span'> {
  /** The word in the tag, and its color. */
  type?: keyof typeof TYPES;
  /** Draws a check with the tooltip "Verified App". `official` has one with its own tooltip, unless you set `false`. */
  verified?: boolean;
  /** Draws a white tag with blurple text, for a colored background. `original-poster` and `not-staff` keep their own colors. The check stays white, so it cannot be seen on a white tag. */
  inverted?: boolean;
  /** `md` is the tag in messages, `sm` the one in the member list and in direct messages. */
  size?: 'md' | 'sm';
}

export function AppTag({ type = 'app', verified = type === 'official', inverted, size = 'md', className, children, ...props }: AppTagProps) {
  const look: { label: string; className?: string } = TYPES[type];
  const verifiedLabel = type === 'official' ? 'Official Discord Message' : 'Verified App';
  const tag = (
    <span
      role="img"
      aria-label={verified ? verifiedLabel : look.label}
      className={cn(
        'relative top-[1.6px] mt-[2px] ml-1 inline-flex h-[15px] shrink-0 items-center rounded-[4px] bg-dc-background-brand px-[4.4px] align-top indent-0 text-[10px] text-white uppercase',
        inverted && 'bg-white text-dc-brand-500',
        look.className,
        size === 'sm' && 'top-0 mt-0 h-4 px-1',
        className,
      )}
      {...props}
    >
      {verified && <Tooltip label={verifiedLabel}><Icon name="checkmark-small-bold" size={16} className={cn('text-white', size === 'sm' ? '-ml-0.5' : 'mt-[-0.32px] ml-[-3.2px]')} /></Tooltip>}
      {children}
      <span className={cn('font-semibold', size === 'sm' ? 'text-[12px]/[16px]' : 'text-[12.8px]/[15px]')}>{look.label}</span>
    </span>
  );
  return type === 'original-poster' ? <Tooltip label="Original Poster">{tag}</Tooltip> : tag;
}
