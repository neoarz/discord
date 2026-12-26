import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import type { Status, User } from '#components/avatar';
import { Spinner } from '#components/spinner';
import { ServerWidgetLogo, ServerWidgetVoiceState } from './server-widget-art';

const SURFACE_CLASS = 'bg-dc-primary-700 dc-light:bg-white';
const LINK_CLASS = 'dc-focus-ring cursor-pointer rounded-[4px] transition-opacity duration-250 ease-out hover:opacity-60';

export interface ServerWidgetProps extends ComponentProps<'section'> {
  /** The number at the top. It is not counted from the children. */
  onlineCount: number;
  /** Draws a spinner in place of the children, shows 0 at the top and hides the button. */
  loading?: boolean;
  /** Shows the Join Discord button. Turn it off for a server without an invite channel. */
  joinable?: boolean;
  /** Called by the Join Discord button. */
  onJoin?: () => void;
}

/** Children are ServerWidgetChannels, then a ServerWidgetMembers. */
export function ServerWidget({ onlineCount, loading, joinable = true, onJoin, className, children, ...props }: ServerWidgetProps) {
  return (
    <section aria-label="Discord Widget" className={cn('flex h-[500px] w-[350px] flex-col overflow-hidden rounded-[5px] font-dc text-[14px]/[14px] text-white', className)} {...props}>
      <header className="flex shrink-0 items-center justify-between bg-dc-brand-500 p-5">
        <a href="https://discord.com" target="_blank" rel="noreferrer" className={LINK_CLASS}><ServerWidgetLogo /></a>
        <span>{loading ? 0 : onlineCount} {!loading && onlineCount === 1 ? 'Member' : 'Members'} Online</span>
      </header>
      <div className={cn('min-h-0 flex-1 overflow-y-scroll p-5 [&::-webkit-scrollbar]:w-auto [&::-webkit-scrollbar-thumb]:bg-dc-opacity-white-8 dc-light:[&::-webkit-scrollbar-thumb]:bg-black/8', SURFACE_CLASS)}>
        {loading ? <Spinner className="h-full" /> : children}
      </div>
      <footer className={cn('flex min-h-[30px] shrink-0 items-center py-1.5 pr-1.5 pl-5 shadow-[0_-1px_18px_var(--dc-opacity-black-20),0_-1px_0_var(--dc-opacity-black-20)]', SURFACE_CLASS)}>
        <span className="flex-1 text-[#8a8e94] opacity-50 dc-light:text-black dc-light:opacity-70">Hangout with people who get it</span>
        {!loading && joinable && <button type="button" className={cn(LINK_CLASS, 'h-[30px] w-[120px] shrink-0 border border-[#212325] bg-dc-opacity-white-8 bg-clip-padding shadow-[inset_0_1px_0_var(--dc-opacity-white-4)] dc-light:text-black dc-light:opacity-70 dc-light:hover:opacity-70')} onClick={onJoin}>Join Discord</button>}
      </footer>
    </section>
  );
}

export interface ServerWidgetChannelProps {
  /** The name of the voice channel. */
  name: string;
  /** ServerWidgetItems for the people in the channel. */
  children?: ReactNode;
}

export function ServerWidgetChannel({ name, children }: ServerWidgetChannelProps) {
  return (
    <div className="mt-3 first:mt-0 [&:not(:has(+[data-channel]))]:mb-[30px]" data-channel>
      <h3 className="mb-3 text-[18px]/[18px] dc-light:text-[#8a8e94]">{name}</h3>
      {children}
    </div>
  );
}

/** Everyone who is online. Children are ServerWidgetItems. */
export function ServerWidgetMembers({ children }: {
  /** ServerWidgetItems for everyone who is online. */
  children?: ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-[#8a8e94] uppercase">Members Online</h3>
      {children}
    </div>
  );
}

// The standalone widget uses Discord's earlier palette.
const STATUS_CLASSES = {
  online: 'bg-[#24934e] dc-light:bg-[#23a55a]',
  idle: 'bg-[#af7615] dc-light:bg-[#f0b232]',
  dnd: 'bg-[#da373c] dc-light:bg-[#f23f43]',
  offline: 'bg-[#80848e]',
} as const satisfies Partial<Record<Status, string>>;

export interface ServerWidgetItemProps {
  /** The picture and name. Nothing else of the user is drawn. */
  user: User;
  /** The dot on the picture. Leave it out for people in a voice channel, as Discord does. */
  status?: keyof typeof STATUS_CLASSES;
  /** The game someone plays, at the right. */
  activity?: string;
  /** Draws a crossed out microphone. */
  muted?: boolean;
  /** Draws crossed out headphones. Unlike in the app, the microphone needs `muted` too. */
  deafened?: boolean;
}

export function ServerWidgetItem({ user, status, activity, muted, deafened }: ServerWidgetItemProps) {
  return (
    <div className="my-1.5 flex items-center pl-2.5">
      <span className="relative mr-1 size-4 shrink-0">
        <img className="size-4 rounded-[8px]" src={user.avatar} alt="" />
        {status && <span role="img" aria-label={status} className={cn('absolute right-0 bottom-0 size-1.5 rounded-[3px]', STATUS_CLASSES[status])} />}
      </span>
      <span className="min-w-0 flex-1 truncate text-[#8a8e94]">{user.name}</span>
      {activity && <span className="min-w-0 flex-1 truncate text-right text-[#4e5058] dc-light:text-[#8a8e94] dc-light:opacity-50">{activity}</span>}
      {(muted || deafened) && <span className="flex shrink-0 gap-2">{muted && <ServerWidgetVoiceState state="muted" />}{deafened && <ServerWidgetVoiceState state="deafened" />}</span>}
    </div>
  );
}
