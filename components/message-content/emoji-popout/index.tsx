import { useState, type ReactNode } from 'react';
import { cn, isImageUrl } from '#utils';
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
  /** Shows the loading shape while Discord looks up the source. */
  loading?: boolean;
  /** The server it comes from, in a darker part at the bottom. */
  server?: EmojiPopoutServer;
  /** Draws a button with this text, such as `Join Server` or `Get Nitro`. */
  actionLabel?: string;
  /** Choose the Join Server or Get Nitro style for your own button wording. */
  actionKind?: 'join' | 'nitro' | 'other';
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

export function EmojiPopout({ type = 'emoji', name, value, description, loading, server, actionLabel, actionKind = actionLabel === 'Join Server' ? 'join' : actionLabel === 'Get Nitro' ? 'nitro' : 'other', onAction, className }: EmojiPopoutProps) {
  if (loading) return (
    <EmojiPopoutPanel label={name} className={className}>
      <div aria-busy className="relative m-4 h-[78px] w-64 overflow-hidden" style={{ maskImage: LOADING_MASK }}>
        <div className="size-full bg-[linear-gradient(to_right,var(--dc-primary-600),var(--dc-primary-500),var(--dc-primary-600))] bg-size-[200%_100%] motion-safe:animate-[dc-text-shimmer_2s_ease-in-out_infinite_alternate] dc-light:bg-[linear-gradient(to_right,var(--dc-primary-100),var(--dc-primary-200),var(--dc-primary-100))]" />
      </div>
    </EmojiPopoutPanel>
  );
  const label = type === 'emoji' ? `:${name}:` : name;
  const title = !server && label === ':pizza:' ? `${label} (without pineapple)` : label;
  return (
    <EmojiPopoutPanel label={name} className={cn('min-w-72', type === 'emoji' && 'w-fit max-w-90', type === 'emoji' && isImageUrl(value) && 'dc-light:shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]', className)}>
      <div className="p-4 select-text">
        <div className="flex">
          <Emoji value={value} className={cn('size-12 shrink-0', type === 'emoji' && 'mt-1')} />
          <div className="ml-2.5 flex min-w-0 flex-auto flex-col justify-center">
            {type === 'sticker' ? (
              <Tooltip whenTruncated label={title}><strong className="block truncate text-[16px]/[20px] font-semibold text-dc-text">{title}</strong></Tooltip>
            ) : <strong className="text-[16px]/[20px] font-semibold wrap-anywhere text-dc-text">{title}</strong>}
            <span className={cn('text-[14px]/[18px]', type === 'emoji' && '[contain:inline-size]')}>{description}</span>
          </div>
        </div>
        {actionLabel && <Button variant={actionKind === 'nitro' ? type === 'emoji' ? 'expressive' : 'success' : 'primary'} icon={actionKind === 'nitro' ? 'nitro-wheel' : undefined} size="sm" fullWidth className="mt-4" onClick={onAction}>{actionLabel}</Button>}
      </div>
      {server && <Source type={type} server={server} hasJoinButton={Boolean(actionLabel) && actionKind === 'join'} />}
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
      className={cn('w-72 overflow-hidden rounded-[8px] bg-dc-background-surface-highest/90 text-left text-dc-text shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] backdrop-blur-[8px] dc-light:bg-dc-background-surface-high', className)}
    >
      {children}
    </section>
  );
}

const LOADING_MASK = `url("data:image/svg+xml;utf8,<svg width='256' height='78' viewBox='32 24 256 78' fill='none' xmlns='http://www.w3.org/2000/svg'><path fill-rule='evenodd' clip-rule='evenodd' d='M36 24C33.7909 24 32 25.7909 32 28V78C32 80.2091 33.7909 82 36 82H86C88.2091 82 90 80.2091 90 78V28C90 25.7909 88.2091 24 86 24H36ZM110 24C107.791 24 106 25.7909 106 28V38C106 40.2091 107.791 42 110 42H179C181.209 42 183 40.2091 183 38V28C183 25.7909 181.209 24 179 24H110ZM106 58C106 55.7909 107.791 54 110 54H284C286.209 54 288 55.7909 288 58V68C288 70.2091 286.209 72 284 72H110C107.791 72 106 70.2091 106 68V58ZM110 84C107.791 84 106 85.7909 106 88V98C106 100.209 107.791 102 110 102H223C225.209 102 227 100.209 227 98V88C227 85.7909 225.209 84 223 84H110Z' fill='black' /></svg>")`;

const MOST_IMAGES = 12;

function Source({ type, server, hasJoinButton }: { type: 'emoji' | 'sticker'; server: EmojiPopoutServer; hasJoinButton: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { name, iconUrl, joined, onlineCount, badge, more = [], onOpen, onJoin } = server;
  const images = joined || onlineCount === undefined ? [] : more.slice(0, MOST_IMAGES).map((image) => (typeof image === 'string' ? { name: undefined, value: image } : image));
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
                {hasJoinButton || joined ? 'Discoverable Server' : <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onJoin}>Join Server</button>}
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
                return imageName ? <Tooltip key={value} delay={300} label={type === 'emoji' ? `:${imageName}:` : imageName}>{image}</Tooltip> : image;
              })}
            </div>}
        </>
      )}
    </div>
  );
}
