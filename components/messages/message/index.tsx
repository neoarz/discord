import { useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { AppTag } from '#components/app-tag';
import { useAnimatedImage, type User } from '#components/avatar';
import { ButtonAppDots } from '#components/button';
import { DisplayName } from '#components/display-name';
import { Icon } from '#components/icon';
import { Markdown } from '#components/markdown';
import { RoleCircleOutlined } from '#components/role-circle';
import { Tooltip } from '#components/tooltip';
import { compactTimeWidth, MessageContextLine, messageDirection, pressable, ProfileTrigger, type MessageContext, type MessagePart } from './message-context';

export { MESSAGE_ATTACHMENTS, messageDirection } from './message-context';
export type { MessageCommandContext, MessageCommandOption, MessageContext, MessagePart, MessageReplyContext } from './message-context';
export { MessageLinkedRoleBadge, MessageNewMemberBadge, type MessageLinkedRoleBadgeProps, type MessageNewMemberBadgeProps } from './message-badges';
export { MessageForward, type MessageForwardProps } from './message-forward';
export { MessagePublishHint, type MessagePublishHintProps } from './message-publish';
export { MessageGroup, type MessageGroupProps } from './message-group';

export interface MessageProps extends Omit<ComponentProps<'article'>, 'content'> {
  /** Who wrote it: the picture with its `decoration`, and the name in its `color` or `nameStyle`. Leave it out to continue the message above. */
  user?: User;
  /** A UserProfilePopout that opens beside the picture or name when you click it. Needs a `user`. */
  profile?: ReactNode;
  /** Drawn after the name and before the app tag: a ServerTag, a MessageNewMemberBadge, a MessageLinkedRoleBadge, or several of them. Needs a `user`. */
  userTag?: ReactNode;
  /** URL of the role icon after the name, before any badges. */
  roleIcon?: string;
  /** Keeps the name in the normal color and draws the color as a dot before it, one of the ways Discord can show role colors. */
  roleDot?: boolean;
  /** Dims the picture and puts a red clock before the name, as moderators see it for a member in timeout. Needs a `user`. */
  timedOut?: boolean;
  /** The time as you want it written, such as `11:31 AM`. Without a `user` it stands at the left, and only while you point at the message. */
  time?: string;
  /** The full date, shown in a tooltip when you point at the time. */
  fullTime?: string;
  /** The denser layout from the settings of Discord: the time, the name and the text in one line. Every message needs a `user` then. */
  compact?: boolean;
  /** Draws the picture before the name of a `compact` message. Discord hides it unless you turn it on. */
  compactAvatar?: boolean;
  /** Hides the time of a `compact` message until you point at it, because the message above is from the same person. */
  continued?: boolean;
  /** The text, in Discord Markdown. Up to 30 emoji without other text are drawn large, unless `mediaTime` is set. */
  content?: string;
  /** A moment in the video this message answers, such as `0:15`. It stands before the text as a blue `@0:15`. */
  mediaTime?: string;
  /** A MessageEditor. It is drawn in place of `content`. */
  editor?: ReactNode;
  /** The line above the message: the message it answers, or the slash command it came from. */
  context?: MessageContext;
  /** Colors the background and the left edge, for the reason you choose. */
  highlight?: 'ephemeral' | 'mention' | 'reply' | 'jump' | 'automod' | 'nitro';
  /** Why Discord shows an ephemeral message only to you, as a second line in the note below it. Needs `highlight="ephemeral"`. */
  ephemeralReason?: string;
  /** Adds the Dismiss link to the note below an ephemeral message. */
  dismissible?: boolean;
  /** Called by the Dismiss link. The message does not hide itself, so remove it then. */
  onDismiss?: () => void;
  /** `sending` fades the text, `failed` makes it red. `unsupported` is a message of a kind this version of Discord does not know, with a sentence in place of `content`. */
  state?: 'sending' | 'failed' | 'unsupported';
  /** What became of a command that this app got: it still waits, or there is no answer. Drawn in place of `content`. */
  interaction?: keyof typeof INTERACTIONS;
  /** Adds `(edited)` after the text. Pass the full date in place of `true` to show it in a tooltip. */
  edited?: boolean | string;
  /** Puts a bell after the time, for a message sent with `@silent`. Needs a `user`. */
  muted?: boolean;
  /** A MessageActions bar over the top right corner, shown while you point at the message. Hidden while editing, while `state` is `sending`, or on an ephemeral message unless it failed. */
  actions?: ReactNode;
  /** Some of the roles you mentioned were not added to the thread, which is written in red below the content. */
  rolesNotAdded?: boolean;
  /** Called when something in the message is clicked that opens or jumps to something: the author, the message it answers, the command it came from. It gets the name of that part. */
  onPartClick?: (part: MessagePart) => void;
  /** Draws it as if the pointer is over it, so the `actions` are visible. */
  hovered?: boolean;
}

const HIGHLIGHT_CLASS = {
  ephemeral: 'bg-dc-background-brand/5 before:bg-dc-background-brand dc-hover:bg-dc-background-brand/10',
  mention: 'bg-dc-message-mentioned-background dc-hover:bg-dc-message-mentioned-background-hover before:bg-dc-icon-feedback-warning',
  reply: 'bg-dc-message-highlight-background dc-hover:bg-dc-background-brand/10 before:bg-dc-background-brand',
  jump: 'bg-[linear-gradient(var(--dc-message-highlight-background),var(--dc-message-highlight-background)),linear-gradient(var(--dc-message-highlight-background),var(--dc-message-highlight-background))] before:bg-dc-text-brand',
  automod: 'bg-dc-message-automod-background dc-hover:bg-dc-message-automod-background-hover before:bg-dc-text-feedback-critical',
  nitro: 'bg-[linear-gradient(to_right,#8547c614,#ab5d8a14)] dc-hover:bg-[linear-gradient(to_right,#8547c633,#ab5d8a33)] before:bg-[linear-gradient(to_top,#8547c6,#b845c1,#ab5d8a)]',
} as const;

const INTERACTIONS = {
  sending: 'Sending command...',
  thinking: '{name} is thinking...',
  'timed-out': 'The application did not respond',
  failed: 'This interaction failed',
} as const;

const STATE_CLASS = { sending: 'opacity-50', failed: 'text-dc-text-feedback-critical [&_a]:text-dc-text-feedback-critical [&_code]:text-dc-text-feedback-critical', unsupported: 'text-dc-text-muted select-none dc-light:text-inherit' } as const;

export function Message({
  user, profile, userTag, roleIcon, roleDot, timedOut, time, fullTime, compact, compactAvatar, continued, content: givenContent, mediaTime, editor, context, highlight, ephemeralReason, dismissible = true, onDismiss, state, interaction, edited, muted, rolesNotAdded, actions, onPartClick, hovered, onMouseEnter, onMouseLeave, className, children, ...props
}: MessageProps) {
  const [over, setOver] = useState(false);
  const content = state === 'unsupported' ? 'Message cannot be displayed by this version of the app.' : givenContent;
  const openAuthor = () => onPartClick?.('author');
  const mark = edited && <EditedMark date={edited} compact={compact} />;
  const hasText = content !== undefined && !editor && !interaction;
  const text = (
    <Markdown type={user?.app ? 'app-message' : 'message'} className={cn('-ml-[72px] overflow-hidden pl-[72px] font-(--dc-weight-body)', compact && 'ml-0 inline overflow-visible pl-0', messageDirection(content ?? ''), state && STATE_CLASS[state])} jumboEmoji={!mediaTime && !compact} prefix={mediaTime && <button type="button" className="dc-focus-ring mr-1 cursor-pointer rounded-[4px] text-dc-text-link" onClick={() => onPartClick?.('media-time')}>@{mediaTime}</button>} suffix={mark}>{content ?? ''}</Markdown>
  );
  const isActionable = !editor && state !== 'sending' && interaction !== 'sending' && (highlight !== 'ephemeral' || state === 'failed');
  return (
    <article
      tabIndex={actions && isActionable ? 0 : undefined}
      data-discord-hovered={hovered || Boolean(editor) || undefined}
      data-discord-compact={compact || undefined}
      onMouseEnter={(event) => {
        setOver(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setOver(false);
        onMouseLeave?.(event);
      }}
      data-discord-group={user && ''}
      data-discord-mentioned={highlight === 'mention' ? '' : undefined}
      className={cn(
        'group/message relative rounded-r-[4px] py-0.5 pr-6 pl-[72px] wrap-break-word outline-none dc-hover:bg-dc-message-background-hover',
        interaction === 'sending' && 'opacity-50',
        user && 'mt-[17px] min-h-11',
        compact && ['mt-0 min-h-[26px] pl-20', user && !continued && 'mt-px'],
        highlight && ['before:absolute before:inset-y-0 before:left-0 before:w-0.5', HIGHLIGHT_CLASS[highlight]],
        !compact && [
          'has-data-[discord-thread]:after:absolute has-data-[discord-thread]:after:bottom-[29px] has-data-[discord-thread]:after:left-[35px] has-data-[discord-thread]:after:box-content has-data-[discord-thread]:after:w-8',
          'has-data-[discord-thread]:after:rounded-bl-[8px] has-data-[discord-thread]:after:border-b-2 has-data-[discord-thread]:after:border-l-2 has-data-[discord-thread]:after:border-dc-spine',
          context ? 'after:top-[70px]' : 'after:top-12',
        ],
        className,
      )}
      {...props}
    >
      {context && <MessageContextLine context={context} compactTime={compact ? (time ?? '') : undefined} onPress={(part) => onPartClick?.(part)} />}
      {compact && user && (
        <div className="relative -ml-20 pl-20 -indent-16 before:hidden group-has-data-[discord-thread]/message:before:block before:absolute before:start-10 before:top-6 before:bottom-0 before:w-0.5 before:bg-dc-background-mod-subtle text-[16px]/[22px] font-(--dc-weight-body) [&_:is(pre,ul,ol,blockquote,h1,h2,h3)]:indent-0">
          <CompactHeader user={user} profile={profile} tag={userTag} roleIcon={roleIcon} roleDot={roleDot} timedOut={timedOut} hovered={hovered || over} time={time} fullTime={fullTime} muted={muted} onPress={openAuthor} showAvatar={compactAvatar} continued={continued} />
          {hasText && text}
        </div>
      )}
      {user && !compact && <MessageHeader user={user} profile={profile} tag={userTag} roleIcon={roleIcon} roleDot={roleDot} timedOut={timedOut} hovered={hovered || over} time={time} fullTime={fullTime} muted={muted} onPress={openAuthor} />}
      {!user && time && (
        <WithDate date={fullTime}><time className="absolute left-0 z-1 w-14 text-right text-[11px]/[22px] font-medium text-dc-text-muted opacity-0 select-none group-focus-visible/message:opacity-100 group-dc-hover/message:opacity-100">{time}</time></WithDate>
      )}
      {editor}
      {interaction && <InteractionLine interaction={interaction} name={user?.name ?? 'App'} />}
      {hasText && !(compact && user) && text}
      {(children || rolesNotAdded || highlight === 'ephemeral') && (
        <div data-discord-app-components className={cn(compact && 'relative before:hidden has-data-[discord-thread]:before:block before:absolute before:top-0 before:bottom-[29px] before:-start-10 before:box-content before:w-9 before:rounded-es-[8px] before:border-s-2 before:border-b-2 before:border-dc-border-subtle', 'grid grid-cols-[minmax(0,1fr)] justify-items-start gap-1 py-0.5 has-[>.dc-app-component]:w-fit has-[>.dc-app-component]:max-w-[min(600px,100%)] has-[>.dc-app-component]:justify-items-stretch has-[>.dc-app-component]:gap-2 [&:not(:has(>.dc-app-component))>[data-discord-app-controls]+[data-discord-app-controls]]:mt-0.5 [&>[data-discord-reactions]]:order-1 [&>[data-discord-thread]]:order-4')}>
          {rolesNotAdded && <div className="text-[12px]/[16px] text-dc-text-feedback-critical">Some roles were not mentioned or added to the thread.</div>}
          {children}
          {content === undefined && mark}
          {highlight === 'ephemeral' && <EphemeralNotice reason={ephemeralReason} dismissible={dismissible} onDismiss={onDismiss} />}
        </div>
      )}
      {actions && isActionable && (
        <div className={cn('pointer-events-none absolute right-0 z-1 pr-3.5 pl-8 opacity-0 group-dc-hover/message:pointer-events-auto group-dc-hover/message:opacity-100', user && !compact && context?.type !== 'reply' ? '-top-4' : '-top-[25px]')}>
          {actions}
        </div>
      )}
      {actions && isActionable && <span className="pointer-events-none absolute inset-x-1 inset-y-0 hidden rounded-[4px] outline-4 outline-dc-focus-ring group-focus-visible/message:block" />}
    </article>
  );
}

function InteractionLine({ interaction, name }: { interaction: keyof typeof INTERACTIONS; name: string }) {
  const hasFailed = interaction === 'timed-out' || interaction === 'failed';
  return (
    <div className={cn('mt-1 flex items-center gap-2 text-[16px]/[20px]', hasFailed && 'text-dc-text-feedback-critical')}>
      {hasFailed ? <Icon name="circle-error" size={16} className="shrink-0 text-dc-icon-feedback-critical" /> : <ButtonAppDots />}
      {INTERACTIONS[interaction].replace('{name}', name)}
    </div>
  );
}

interface MessageHeaderProps {
  user: User;
  profile: ReactNode;
  tag: ReactNode;
  roleIcon: string | undefined;
  roleDot: boolean | undefined;
  timedOut: boolean | undefined;
  hovered: boolean | undefined;
  time: string | undefined;
  fullTime: string | undefined;
  muted: boolean | undefined;
  onPress: () => void;
}

function MessageHeader({ user, profile, tag, roleIcon, roleDot, timedOut, hovered, time, fullTime, muted, onPress }: MessageHeaderProps) {
  const decoration = useAnimatedImage(user.decoration, hovered ? user.movingDecoration : undefined);
  return (
    <>
      <ProfileTrigger profile={profile}><img aria-hidden data-discord-avatar className={cn('absolute left-4 z-1 mt-0.5 size-10 cursor-pointer overflow-hidden rounded-full object-cover before:block before:size-full before:bg-dc-background-mod-subtle hover:drop-shadow-dc-medium active:translate-y-px', timedOut && 'opacity-50')} src={user.avatar} alt=" " onClick={onPress} /></ProfileTrigger>
      {decoration && <img aria-hidden className="pointer-events-none absolute left-[12.8px] z-1 -mt-px size-12 max-w-none select-none group-has-[[data-discord-avatar]:active]/message:translate-y-px" src={decoration} alt="" />}
      <h3 className="min-h-[22px] overflow-clip [overflow-clip-margin:4px] text-[16px]/[22px] whitespace-break-spaces">
        <span className="mr-1">
          {timedOut && <TimedOutIcon className="mr-2" />}
          <AuthorName user={user} profile={profile} roleDot={roleDot} hovered={hovered} onPress={onPress} />
          {roleIcon && <img className="relative top-px ml-1 inline size-5 align-top" src={roleIcon} alt="" />}
          {tag && <span className="ml-1">{tag}</span>}
          {user.app && <AppTag verified={user.app === 'verified'} />}
        </span>
        {time && <WithDate date={fullTime}><time className="ml-1 inline-block h-5 text-[12px]/[22px] font-medium text-dc-chat-text-muted">{time}</time></WithDate>}
        {muted && <SilentIcon className="mx-1" />}
      </h3>
    </>
  );
}

function AuthorName({ user, profile, roleDot, hovered, onPress }: Pick<MessageHeaderProps, 'user' | 'profile' | 'roleDot' | 'hovered' | 'onPress'>) {
  return (
    <>
      {roleDot && <RoleCircleOutlined color={user.color} className="mr-1" />}
      <ProfileTrigger profile={profile}>
        <span {...pressable(onPress)} className="dc-focus-ring cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-text-strong hover:underline">
          <DisplayName roleColor={roleDot ? undefined : user.color} {...user.nameStyle} glowing={hovered} animated={hovered}>{user.name}</DisplayName>
        </span>
      </ProfileTrigger>
    </>
  );
}

function TimedOutIcon({ className }: { className: string }) {
  return (
    <Tooltip label="This is only visible to moderators and indicates this user is timed out.">
      <Icon name="clock-warning" size={12} className={cn('inline align-[-1px] text-dc-icon-feedback-critical', className)} />
    </Tooltip>
  );
}

function SilentIcon({ className }: { className: string }) {
  return (
    <Tooltip label="This is a @silent message.">
      <Icon name="bell-z" size={16} className={cn('relative top-[3px] inline cursor-pointer align-top text-dc-interactive-text', className)} />
    </Tooltip>
  );
}

interface CompactHeaderProps extends MessageHeaderProps {
  showAvatar: boolean | undefined;
  continued: boolean | undefined;
}

function CompactHeader({ user, profile, tag, roleIcon, roleDot, timedOut, hovered, time = '', fullTime, muted, onPress, showAvatar, continued }: CompactHeaderProps) {
  return (
    <h3 className="inline">
      <WithDate date={fullTime}><time className={cn('mr-1 inline-block h-5 cursor-default text-right indent-0 text-[11px]/[22px] font-medium text-dc-text-muted', continued && 'opacity-0 group-focus-visible/message:opacity-100 group-dc-hover/message:opacity-100')} style={{ width: compactTimeWidth(time) }}>{time}</time></WithDate>
      {showAvatar && <ProfileTrigger profile={profile}><img aria-hidden className={cn('relative top-[.18em] mr-[.25em] ml-[.1em] inline size-[1em] cursor-pointer rounded-full object-cover align-baseline', timedOut && 'opacity-50')} src={user.avatar} alt=" " onClick={onPress} /></ProfileTrigger>}
      <span className="mr-1">
        {timedOut && <TimedOutIcon className="mx-1" />}
        {user.app && <>{' '}<AppTag verified={user.app === 'verified'} className="mr-1 ml-0 indent-0" />{' '}</>}
        <AuthorName user={user} profile={profile} roleDot={roleDot} hovered={hovered} onPress={onPress} />
        {roleIcon && <img className="relative top-px ml-1 inline size-5 align-top" src={roleIcon} alt="" />}
        {tag && <span className="ml-1 indent-0">{tag}</span>}
      </span>{' '}
      {muted && <SilentIcon className="mx-1" />}
    </h3>
  );
}

const DATE_DELAY_MS = 750;

function WithDate({ date, children }: { date: string | undefined; children: ReactNode }) {
  return date ? <Tooltip label={date} delay={DATE_DELAY_MS}>{children}</Tooltip> : children;
}

function EditedMark({ date, compact }: { date: string | true; compact?: boolean }) {
  return (
    <span className={cn('ml-1 inline-block h-5 indent-0 text-[12px]/[22px] font-medium select-none', compact ? 'text-dc-text-muted' : 'text-dc-chat-text-muted')}>
      <WithDate date={date === true ? undefined : date}><span className="text-[10px]/[1] font-normal">(edited)</span></WithDate>
    </span>
  );
}

function EphemeralNotice({ reason, dismissible, onDismiss }: { reason: string | undefined; dismissible: boolean; onDismiss: (() => void) | undefined }) {
  const dismiss = (label: string) => <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={onDismiss}>{label}</button>;
  return (
    <div className="order-3 mt-1 min-h-4 text-[12px]/[12px] font-(--dc-weight-body) text-dc-text-muted">
      <Icon name="eye" size={16} className="mr-1 inline align-text-bottom" />
      {reason ? (
        <span className="inline-flex flex-col leading-[1.33]">
          <span>Only you can see this message.</span>
          <span>{reason}{dismissible && <> • {dismiss('Dismiss')}</>}</span>
        </span>
      ) : (
        <>Only you can see this{dismissible && <> • {dismiss('Dismiss message')}</>}</>
      )}
    </div>
  );
}
