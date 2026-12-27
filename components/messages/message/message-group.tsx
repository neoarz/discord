import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

const TYPES = {
  blocked: { icon: 'deny', text: (count: number) => `${count || 'No'} blocked ${count === 1 ? 'message' : 'messages'}` },
  ignored: { icon: 'eye-slash', text: (count: number) => `${count || 'No'} ignored ${count === 1 ? 'message' : 'messages'}` },
  spam: { icon: 'x-small', text: (count: number) => `${count} ${count === 1 ? 'message' : 'messages'} hidden from likely spammer.` },
  unlinked: { icon: 'game-controller', text: (count: number, names: readonly string[], onUserClick?: (name: string) => void) => unlinkedText(count, names, onUserClick) },
  suspended: { icon: 'chat-x', text: (count: number) => `${count === 0 ? 'No messages' : count === 1 ? 'One message' : 'Some messages'} removed from a suspended account.` },
} as const satisfies Record<string, { icon: IconName; text: (count: number, names: readonly string[]) => ReactNode }>;

function unlinkedText(count: number, names: readonly string[], onUserClick?: (name: string) => void) {
  const link = (name: string | undefined) => name && <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] font-medium text-dc-interactive-text-active hover:underline" onClick={() => onUserClick?.(name)}>{name}</button>;
  if (names.length <= 1) return <>{link(names[0])} sent {count === 1 ? 'a message' : 'messages'} in game but hasn't linked their Discord account yet.</>;
  const others = names.length > 2 ? ` +${names.length - 2}` : '';
  return <>{link(names[0])}, {link(names[1])}{others} sent messages in game but haven't linked their Discord accounts yet.</>;
}

export interface MessageGroupProps {
  /** Why the messages are hidden. It sets the icon and the sentence. A `suspended` group has no link and never shows its messages. */
  type?: keyof typeof TYPES;
  /** Uses the narrow gutter of compact messages. */
  compact?: boolean;
  /** The number in the sentence. It is not counted from `children`. */
  messageCount: number;
  /** Who wrote them, for `unlinked`: people who play a game, but have no Discord account linked to it. */
  userNames?: readonly string[];
  /** Called with the name you click in an `unlinked` group. */
  onUserClick?: (name: string) => void;
  /** Starts with the messages hidden. After that the Show and Hide link decides. */
  defaultCollapsed?: boolean;
  /** The hidden messages, each a Message. */
  children?: ReactNode;
}

export function MessageGroup({ type = 'blocked', compact, messageCount, userNames = [], onUserClick, defaultCollapsed = true, children }: MessageGroupProps) {
  const { icon, text } = TYPES[type];
  const isSuspended = type === 'suspended';
  const [isFolded, setIsFolded] = useState(defaultCollapsed);
  const isCollapsed = isFolded || isSuspended;
  return (
    <div className={cn(compact ? 'mt-px' : 'mt-[17px]', !isCollapsed && 'bg-dc-message-background-hover')}>
      <div role="group" className={cn('group/fold relative rounded-r-[4px] py-1 pr-6 pl-[72px] text-[16px]/[22px] font-(--dc-weight-body) select-none hover:bg-dc-message-background-hover', compact && 'pl-20')}>
        <span className={cn('h-[1lh] items-center justify-center text-dc-text-muted', compact ? 'relative -ms-[4ch] me-4 inline-flex align-top' : 'absolute left-0 flex w-[72px]')}>
          <Icon name={icon} size={isSuspended ? 18 : 16} className={cn(isSuspended && '-mt-0.5')} />
        </span>
        <span className={isSuspended ? 'text-dc-channels' : 'text-dc-text'}>{text(messageCount, userNames, onUserClick)}</span>
        {!isSuspended && (
          <>
            {' — '}
            <span
              role="button"
              tabIndex={0}
              aria-expanded={!isCollapsed}
              className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-muted group-hover/fold:text-dc-text-link hover:underline"
              onClick={() => setIsFolded(!isCollapsed)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                setIsFolded(!isCollapsed);
              }}
            >
              {isCollapsed ? 'Show' : 'Hide'}
            </span>
          </>
        )}
      </div>
      {!isCollapsed && children}
    </div>
  );
}
