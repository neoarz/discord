import type { ReactNode } from 'react';
import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface ActivityInviteAction {
  /** The text of the button. */
  readonly label: string;
  /** The icon before the text. */
  readonly icon?: IconName;
  /** Turns the button off. */
  readonly disabled?: boolean;
  /** Called by the button. */
  readonly onClick?: () => void;
}

export interface ActivityInviteProps {
  /** The small line at the top, such as `Game Invitation`. An app has none. */
  header?: string;
  /** The name of the game or activity. */
  title: string;
  /** The URL of the square picture beside the title. */
  iconUrl?: string;
  /** The two colors of the background, from the bottom left to the top right. Discord takes them from the icon. */
  colors: readonly [string, string];
  /** The URL of a wide picture over the top. */
  banner?: string;
  /** What the people do. It picks the word after their number, such as `3 Playing`, and the icon before `elapsed`. */
  type?: 'playing' | 'listening' | 'streaming';
  /** The people who take part. Six are drawn. With more, there are five and a number. */
  users?: readonly User[];
  /** How long it has been going on, such as `12:04`. It is only shown together with `details`. */
  elapsed?: string;
  /** A line about the game, such as `Round 3 of 5`. */
  details?: string;
  /** Your own lines under the title, such as `in 1.2K servers` for an app. They replace everything else there. */
  info?: ReactNode;
  /** Says that the game is over, and hides `details`, `elapsed` and `users`. */
  ended?: boolean;
  /** The text of the button. Without it, that is Join, or Play once the game has `ended`. */
  actionLabel?: string;
  /** Why you cannot join, written under the button. It turns the button off. */
  disabledReason?: string;
  /** Turns the button off without a reason, as when it says Joined. */
  disabled?: boolean;
  /** Shows moving dots in the button. */
  loading?: boolean;
  /** More buttons, before the main one. */
  moreActions?: readonly ActivityInviteAction[];
  /** Called by the button at the bottom. */
  onAction?: () => void;
  /** Called when the picture or the title is clicked. It is not called by the button. */
  onOpen?: () => void;
  /** Classes for the card. */
  className?: string;
}

const TYPES = {
  playing: { icon: 'game-controller', word: 'Playing' },
  listening: { icon: 'music', word: 'Listening' },
  streaming: { icon: 'screen-stream', word: 'Streaming' },
} as const satisfies Record<string, { icon: IconName; word: string }>;

const MOST_AVATARS = 6;

export function ActivityInvite({ header, title, iconUrl, colors, banner, type = 'playing', users = [], elapsed, details, info, ended, actionLabel = ended ? 'Play' : 'Join', disabledReason, disabled, loading, moreActions = [], onAction, onOpen, className }: ActivityInviteProps) {
  const { icon, word } = TYPES[type];
  const Content = onOpen ? 'button' : 'div';
  const visible = users.length > MOST_AVATARS ? MOST_AVATARS - 1 : users.length;
  return (
    <section className={cn('@container w-full max-w-[343px] overflow-hidden rounded-[12px] text-white', className)} style={{ background: `linear-gradient(45deg, ${colors.join(', ')})` }}>
      {banner && <img className="aspect-video w-full object-cover" src={banner} alt="" />}
      <div className="flex flex-col gap-3 p-3">
        {header && <span className="text-[14px]/[18px] font-semibold text-white/70">{header}</span>}
        <Content type={onOpen ? 'button' : undefined} onClick={onOpen} className={cn('flex min-w-0 gap-3 text-left', onOpen && 'group/activity dc-focus-ring cursor-pointer rounded-[4px]')}>
          {iconUrl && <img className="size-16 shrink-0 rounded-[12px] bg-black/64 object-cover [@container(max-width:270px)]:hidden" src={iconUrl} alt="" />}
          <span className="flex min-w-0 flex-1 flex-col justify-center">
            <strong className="truncate text-[16px]/[20px] font-semibold group-hover/activity:underline">{title}</strong>
            <span className="mt-0.5 flex flex-col gap-1 text-[12px]/[16px] font-medium text-white/70">
              {info}
              {!info && ended && <span>{disabledReason ? 'Game has ended.' : 'Game ended. Start a new one?'}</span>}
              {!info && !ended && details && (
                <span className="flex min-w-0 gap-3">
                  {elapsed && <span className="flex shrink-0 items-center gap-1 tabular-nums"><Icon name={icon} size={12} />{elapsed}</span>}
                  <span className="flex min-w-0 items-center gap-1"><Icon name="paper" size={12} className="shrink-0" /><span className="truncate">{details}</span></span>
                </span>
              )}
              {!info && !ended && users.length > 0 && (
                <span className="flex gap-1 font-normal">
                  <span className="flex -space-x-[3px]">
                    {users.slice(0, visible).map((user) => (
                      <span key={user.name} className="not-last:mask-[radial-gradient(circle_at_21px_8px,transparent_9px,#000_9.5px)]">
                        <Tooltip label={user.name}><img className="block size-4 rounded-full object-cover" src={user.avatar} alt={user.name} /></Tooltip>
                      </span>
                    ))}
                    {users.length > visible && <span className="flex h-4 min-w-4 items-center justify-center rounded-[8px] bg-dc-background-base-lowest px-1 text-[10px]/none font-semibold text-dc-text">+{Math.min(99, users.length - visible)}</span>}
                  </span>
                  {`${users.length} ${word}`}
                </span>
              )}
            </span>
          </span>
        </Content>
        <div className="flex flex-row-reverse gap-2 [@container(max-width:300px)]:flex-col">
          <div className="flex flex-[50%] flex-col items-center gap-1">
            <Button variant="overlay-primary" size="md" className="w-full" loading={loading} disabled={disabled || Boolean(disabledReason)} onClick={onAction}>{actionLabel}</Button>
            {disabledReason && <span className="text-center text-[12px]/[16px] font-medium text-white/70">{disabledReason}</span>}
          </div>
          {moreActions.map(({ label, icon: actionIcon, ...action }) => (
            <div key={label} className="flex-[50%]"><Button variant="overlay-secondary" className="w-full" icon={actionIcon} {...action}>{label}</Button></div>
          ))}
        </div>
      </div>
    </section>
  );
}
