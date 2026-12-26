import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

const TYPES = {
  blocked: { icon: 'deny', text: (count: number) => `${count || 'No'} blocked ${count === 1 ? 'message' : 'messages'}` },
  ignored: { icon: 'eye-slash', text: (count: number) => `${count || 'No'} ignored ${count === 1 ? 'message' : 'messages'}` },
  spam: { icon: 'x-small', text: (count: number) => `${count} ${count === 1 ? 'message' : 'messages'} hidden from likely spammer.` },
  unlinked: { icon: 'game-controller', text: (count: number, names: readonly string[]) => unlinkedText(count, names) },
  suspended: { icon: 'chat-x', text: (count: number) => `${count === 0 ? 'No messages' : count === 1 ? 'One message' : 'Some messages'} removed from a suspended account.` },
} as const satisfies Record<string, { icon: IconName; text: (count: number, names: readonly string[]) => string }>;

function unlinkedText(count: number, names: readonly string[]): string {
  if (names.length <= 1) return `${names[0] ?? ''} sent ${count === 1 ? 'a message' : 'messages'} in game but hasn't linked their Discord account yet.`;
  const others = names.length > 2 ? ` +${names.length - 2}` : '';
  return `${names.slice(0, 2).join(', ')}${others} sent messages in game but haven't linked their Discord accounts yet.`;
}

export interface MessageGroupProps {
  /** Why the messages are hidden. It sets the icon and the sentence. A `suspended` group has no link and never shows its messages. */
  type?: keyof typeof TYPES;
  /** The number in the sentence. It is not counted from `children`. */
  messageCount: number;
  /** Who wrote them, for `unlinked`: people who play a game, but have no Discord account linked to it. */
  userNames?: readonly string[];
  /** Starts with the messages hidden. After that the Show and Hide link decides. */
  defaultCollapsed?: boolean;
  /** The hidden messages, each a Message. */
  children?: ReactNode;
}

export function MessageGroup({ type = 'blocked', messageCount, userNames = [], defaultCollapsed = true, children }: MessageGroupProps) {
  const { icon, text } = TYPES[type];
  const isSuspended = type === 'suspended';
  const [isFolded, setIsFolded] = useState(defaultCollapsed);
  const isCollapsed = isFolded || isSuspended;
  return (
    <div className={cn('mt-[17px]', !isCollapsed && 'bg-dc-message-background-hover')}>
      <div role="group" className="group/fold relative rounded-r-[4px] py-1 pr-6 pl-[72px] text-[16px]/[22px] font-(--dc-weight-body) select-none hover:bg-dc-message-background-hover">
        <span className="absolute left-0 flex h-[1lh] w-[72px] items-center justify-center text-dc-text-muted">
          <Icon name={icon} size={isSuspended ? 18 : type === 'unlinked' ? 24 : 16} className={cn(isSuspended && '-mt-0.5')} />
        </span>
        <span className={isSuspended ? 'text-dc-channels' : 'text-dc-text'}>{text(messageCount, userNames)}</span>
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
