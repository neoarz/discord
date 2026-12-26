import { cn } from '#utils';
import type { User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface SystemMessageVoiceInviteCardProps {
  /** The server, before the channel in the small line at the top. */
  serverName: string;
  /** The voice channel, after the server in the small line at the top. */
  channelName: string;
  /** The people in voice, starting with the one who invites. Four pictures fit. With more people there are three and a number. */
  users?: readonly User[];
  /** The one who invites is not in voice, so everyone in `users` counts as another person. */
  authorAbsent?: boolean;
  /** You sent the invite, so it says `Sent an invite` in place of `Invited you`. */
  own?: boolean;
  /** You are already in the channel, so the button says Open in place of Join Voice. */
  joined?: boolean;
  /** Shows moving dots in the button. */
  loading?: boolean;
  /** Fades the button. It cannot be clicked. */
  disabled?: boolean;
  /** Called by the server and channel at the top, and by the big button. */
  onAction?: (action: 'channel' | 'join' | 'open') => void;
}

interface Place {
  readonly size: number;
  readonly className: string;
}

const PLACES: Readonly<Record<number, readonly Place[]>> = {
  1: [{ size: 80, className: 'top-[16.6%] left-[25.6%]' }],
  2: [{ size: 60, className: 'top-[10%] left-[20.6%]' }, { size: 40, className: 'top-[57.5%] left-[54.9%]' }],
  3: [{ size: 60, className: 'top-[4.2%] left-[13.1%]' }, { size: 48, className: 'top-[25%] left-[56.9%]' }, { size: 40, className: 'top-[62.5%] left-[33.4%]' }],
  4: [{ size: 60, className: 'top-[4.2%] left-[16.2%]' }, { size: 48, className: 'top-[55%] left-[54.4%]' }, { size: 40, className: 'top-[63.3%] left-[22.5%]' }, { size: 40, className: 'top-[13.3%] left-[60%]' }],
};
const MAX_PLACES = 4;

/** An invite to a voice channel, sent from the call. It is the content of a Message. */
export function SystemMessageVoiceInviteCard({ serverName, channelName, users = [], authorAbsent, own, joined, loading, disabled, onAction }: SystemMessageVoiceInviteCardProps) {
  return (
    <div className="flex w-full flex-col gap-1">
      <div className="relative isolate flex max-w-[432px] min-w-40 flex-col gap-4 overflow-hidden rounded-[8px] bg-dc-background-surface-high outline -outline-offset-1 outline-dc-border-subtle select-none">
        <div className="pointer-events-none absolute top-0 left-0 -z-1 size-full translate-x-[70%] rounded-full bg-[#0e4f35] blur-[130px]" />
        <div className="pointer-events-none absolute top-0 left-1/2 -z-1 aspect-square w-1/2 bg-[radial-gradient(circle_at_50%_50%,var(--dc-voice-dot)_0,var(--dc-voice-dot)_1.25px,transparent_1.25px)] bg-size-[5%_5%] bg-position-[-7.5%_0] mask-[radial-gradient(100%_50%_at_100%_50%,#000_0,transparent_100%)] [--dc-voice-dot:hsl(from_var(--dc-icon-voice-connected)_h_s_l/0.2)]" />
        <div className="grid h-[136px] grid-cols-2 gap-6 px-4 pt-4">
          <div className={cn('flex min-w-0 flex-col items-start justify-between', users.length === 0 && 'col-span-2')}>
            <button type="button" className="dc-focus-ring inline-flex max-w-full cursor-pointer items-center gap-0.5 rounded-[4px] text-[12px]/[16px] font-medium text-dc-text-muted hover:text-dc-interactive-text-hover" onClick={() => onAction?.('channel')}>
              <Icon name="voice-normal" size={12} className="shrink-0" />
              <span className="truncate">{serverName} / {channelName}</span>
              <Icon name="chevron-small-right" size={12} className="shrink-0" />
            </button>
            <div className="max-w-full">
              <div className="line-clamp-3 text-[16px]/[20px] font-medium">{invitation(users.length, own, authorAbsent)}</div>
              {users.length === 0 && <div className="mt-0.5 text-[14px]/[18px] font-(--dc-weight-body) text-dc-text-muted">No one is currently in voice</div>}
            </div>
          </div>
          {users.length > 0 && <div className="flex justify-end"><Faces users={users} /></div>}
        </div>
        <div className="relative px-4 pb-4 before:absolute before:inset-x-0 before:-top-6 before:bottom-0 before:-z-1 before:bg-linear-to-b before:from-transparent before:to-dc-background-surface-high before:to-[24px]">
          <Button size="sm" variant={joined ? 'secondary' : 'success'} fullWidth loading={loading} disabled={disabled} onClick={() => onAction?.(joined ? 'open' : 'join')}>{joined ? 'Open' : 'Join Voice'}</Button>
        </div>
      </div>
      <div className="flex min-w-0 items-center gap-0.5 text-[14px]/[18px] font-medium text-dc-text-muted select-none">
        <Icon name="eye-slash" size={14} className="shrink-0" />
        <span className="truncate">Only server members can see who's in voice</span>
      </div>
    </div>
  );
}

function invitation(userCount: number, own = false, authorAbsent = false): string {
  const start = own ? 'Sent an invite to join' : 'Invited you to join';
  if (userCount === 0) return `${start} voice`;
  const otherCount = authorAbsent ? userCount : userCount - 1;
  const others = `${otherCount} ${otherCount === 1 ? 'other' : 'others'}`;
  if (authorAbsent) return `${start} ${others} in voice`;
  return `${start} ${own ? 'you' : 'them'}${otherCount > 0 ? ` and ${others}` : ''} in voice`;
}

function Faces({ users }: { users: readonly User[] }) {
  const hasOverflow = users.length > MAX_PLACES;
  const shown = hasOverflow ? users.slice(0, MAX_PLACES - 1) : users;
  const overflowCount = users.length - shown.length;
  const places = PLACES[Math.min(users.length, MAX_PLACES)] ?? [];
  return (
    <div className="relative aspect-160/120 h-full">
      {places.map(({ size, className }, index) => {
        const user = shown[index];
        const placeClass = cn('absolute rounded-full bg-dc-background-surface-high shadow-dc-medium motion-safe:transition-[top,left] motion-safe:duration-250 motion-safe:ease-in-out', className);
        if (!user) return <span key="more" className={cn(placeClass, 'flex size-10 items-center justify-center bg-dc-background-mod-strong text-[14px]/[18px] font-semibold')}>{overflowCount > 99 ? '>99' : `+${overflowCount}`}</span>;
        return (
          <Tooltip key={user.name} label={user.name}>
            <img className={cn(placeClass, 'object-cover')} style={{ width: size, height: size }} src={user.avatar} alt="" />
          </Tooltip>
        );
      })}
    </div>
  );
}
