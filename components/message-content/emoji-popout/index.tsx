import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Emoji } from '#components/emoji';
import { Icon } from '#components/icon';
import { ServerBadge, type ServerBadgeProps } from '#components/server-badge';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';

export interface EmojiPopoutProps {
  /** `sticker` changes the wording, and writes the name without colons. */
  type?: 'emoji' | 'sticker';
  /** The name without colons. */
  name: string;
  /** A Unicode emoji or the URL of a picture. */
  value: string;
  /** Who can use it, such as `A default emoji. You can use this emoji everywhere on Discord.` */
  description: string;
  /** The server it comes from, in a darker part at the bottom. */
  server?: EmojiPopoutServer;
  /** Draws a button with this text, such as `Join Server` or `Get Nitro`. */
  actionLabel?: string;
  /** Called by the button that `actionLabel` adds. */
  onAction?: () => void;
  /** Classes for the box. */
  className?: string;
}

export interface EmojiPopoutServer {
  /** The name of the server. */
  readonly name: string;
  /** The URL of its picture. Without it, the initials are drawn. */
  readonly iconUrl?: string;
  /** You are a member. It changes the wording and hides `more`. */
  readonly joined?: boolean;
  /** How many members are online. Without it, the server is called invite-only. */
  readonly onlineCount?: number;
  /** The mark before the name of the server. */
  readonly badge?: ServerBadgeProps['type'];
  /** Its other emoji or stickers, behind a button that shows them. The first 12 are drawn. A string is the URL of a picture without a tooltip. */
  readonly more?: readonly (string | EmojiPopoutImage)[];
  /** Called when its name or picture is clicked. Without it, they are not buttons. */
  readonly onOpen?: () => void;
  /** Called by the Join Server link of a discoverable server you have not joined. */
  readonly onJoin?: () => void;
}

export interface EmojiPopoutImage {
  /** The name in the tooltip, without colons. */
  readonly name: string;
  /** The URL of the picture. */
  readonly value: string;
}

export function EmojiPopout({ type = 'emoji', name, value, description, server, actionLabel, onAction, className }: EmojiPopoutProps) {
  const label = type === 'emoji' ? `:${name}:` : name;
  const title = !server && label === ':pizza:' ? `${label} (without pineapple)` : label;
  return (
    <EmojiPopoutPanel label={name} className={cn('min-w-72', type === 'emoji' && 'w-fit max-w-90', className)}>
      <div className="p-4 select-text">
        <div className="flex">
          <Emoji value={value} className={cn('size-12 shrink-0', type === 'emoji' && 'mt-1')} />
          <div className="ml-2.5 flex min-w-0 flex-auto flex-col justify-center">
            <strong className="text-[16px]/[20px] font-semibold wrap-anywhere text-dc-text">{title}</strong>
            <span className={cn('text-[14px]/[18px]', type === 'emoji' && '[contain:inline-size]')}>{description}</span>
          </div>
        </div>
        {actionLabel && <Button variant="primary" size="sm" fullWidth className="mt-4" onClick={onAction}>{actionLabel}</Button>}
      </div>
      {server && <Source type={type} server={server} actionLabel={actionLabel} />}
    </EmojiPopoutPanel>
  );
}

export interface EmojiPopoutPanelProps {
  /** The name of the box for screen readers. */
  label: string;
  /** Classes for the box, such as its padding. */
  className?: string;
  /** Anything you want in the box. */
  children: ReactNode;
}

export function EmojiPopoutPanel({ label, className, children }: EmojiPopoutPanelProps) {
  return (
    <section
      aria-label={label}
      className={cn('w-72 overflow-hidden rounded-[8px] bg-dc-background-surface-highest/90 text-left text-dc-text shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] backdrop-blur-[8px] dc-light:bg-dc-background-surface-high dc-light:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className)}
    >
      {children}
    </section>
  );
}

const MOST_IMAGES = 12;

function Source({ type, server, actionLabel }: { type: 'emoji' | 'sticker'; server: EmojiPopoutServer; actionLabel: string | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { name, iconUrl, joined, onlineCount, badge, more = [], onOpen, onJoin } = server;
  const images = joined ? [] : more.slice(0, MOST_IMAGES).map((image) => (typeof image === 'string' ? { name: undefined, value: image } : image));
  const icon = <ServerIcon name={name} src={iconUrl} size={32} className="rounded-[8px]" />;
  return (
    <div className={cn('bg-dc-background-base-lower p-4', type === 'emoji' && '[contain:inline-size]')}>
      <p className={cn('mb-2 text-[14px]/[18px] text-dc-text-subtle', type === 'emoji' && 'font-medium')}>{joined ? 'This' : 'Get this'} {type} {joined ? 'is from' : 'from'}</p>
      <div className="flex items-center">
        {onOpen ? <button type="button" aria-label={name} className="dc-focus-ring shrink-0 cursor-pointer rounded-[8px]" onClick={onOpen}>{icon}</button> : icon}
        <div className="ml-2.5 min-w-0">
          <div className="flex items-center">
            {badge && <ServerBadge type={badge} className="mr-1 shrink-0" />}
            <strong className="min-w-0 truncate text-[16px]/[20px] font-semibold text-dc-text-strong">
              {onOpen ? <button type="button" className="dc-focus-ring max-w-full cursor-pointer truncate rounded-[4px] align-top" onClick={onOpen}>{name}</button> : name}
            </strong>
          </div>
          <span className="flex items-center text-[12px]/[16px]">
            {onlineCount === undefined ? 'Invite-only server' : (
              <>
                {onlineCount.toLocaleString('en-US')} Online
                <span className="mx-2 size-1 shrink-0 rounded-full bg-dc-background-mod-muted" />
                {actionLabel || joined ? 'Discoverable Server' : <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onJoin}>Join Server</button>}
              </>
            )}
          </span>
        </div>
      </div>
      {images.length > 0 && (
        <>
          <button type="button" aria-expanded={isExpanded} className="dc-focus-ring mt-2 flex cursor-pointer rounded-[4px] text-[12px]/[16px] text-dc-interactive-text transition-colors duration-125 hover:text-dc-interactive-text-active" onClick={() => setIsExpanded(!isExpanded)}>
            Show More {type === 'emoji' ? 'Emoji' : 'Stickers'}
            <Icon name="chevron-small-down" size={16} className={cn('relative left-1 transition-transform duration-100', !isExpanded && '-rotate-90')} />
          </button>
          {isExpanded && <div className="mt-1 flex flex-wrap items-center">
              {images.map(({ name: imageName, value }) => {
                const image = <img key={value} className="mx-0.5 my-1 h-8 min-w-8 basis-[calc(16.66667%-4px)] object-contain" src={value} alt={imageName ?? ''} />;
                return imageName ? <Tooltip key={value} label={type === 'emoji' ? `:${imageName}:` : imageName}>{image}</Tooltip> : image;
              })}
            </div>}
        </>
      )}
    </div>
  );
}
