import { Fragment, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { AppTag } from '#components/app-tag';
import type { User } from '#components/avatar';
import { DisplayName } from '#components/display-name';
import { Icon, type IconName } from '#components/icon';
import { MarkdownInline } from '#components/markdown';
import { Tooltip } from '#components/tooltip';
import automodHoverImage from '#assets/automod-hover.gif';
import automodImage from '#assets/automod.png';

export interface SystemMessageAutomodLineProps {
  /** Hides the AutoMod picture and uses the compact gutter. */
  compact?: boolean;
  /** The words after the AutoMod name, such as `safety alert!`. */
  title?: ReactNode;
  /** The time after the title, such as `11:20 AM`. */
  time?: string;
  /** The content of a line without a stopped message: text, or a SystemMessageAlertCard. */
  children?: ReactNode;
  /** The message AutoMod stopped, in a card with links below it. */
  message?: {
    /** Who tried to send it. */
    readonly user: User;
    /** The text, in Discord Markdown. */
    readonly content: string;
    /** The word that broke the rule, which gets a yellow background. */
    readonly keyword?: string;
  };
  /** Small parts under the stopped message with dots between them, such as `Rule: Block Spam`. Needs a `message`. */
  details?: readonly string[];
  /** Why a moderator decided, in a gray box under the details. Needs a `message`. */
  decision?: string;
  /** The words of the links under the message. One named `Actions` has a shield. Needs a `message`. */
  actions?: readonly string[];
  /** What moderators did already, as icons at the end of the links. Each type can be in the list once. Needs a `message`. */
  completed?: readonly SystemMessageAutomodResult[];
  /** Makes the stopped message lighter, as while its menu is open. Needs a `message`. */
  selected?: boolean;
  /** Makes a click on the stopped message jump to the original. */
  onJump?: () => void;
  /** Called when you click a link under the message, with its words. Needs a `message`. */
  onAction?: (action: string) => void;
}

const RESULTS = {
  delete: { icon: 'trash', className: 'text-dc-text-muted' },
  completed: { icon: 'checkmark-large', className: 'text-dc-text-feedback-positive' },
  feedback: { icon: 'flag', className: 'text-dc-text-muted' },
} as const satisfies Record<string, { icon: IconName; className: string }>;

export interface SystemMessageAutomodResult {
  /** The icon: a trash can, a green check or a flag. */
  readonly type: keyof typeof RESULTS;
  /** The tooltip of the icon, such as `neo deleted message 2 minutes ago`. */
  readonly label: string;
}

const MESSAGE_ACTIONS = ['Actions', 'Report Issues', "Delete User's Message"] as const;

export function SystemMessageAutomodLine({ compact, title, time, children, message, ...stopped }: SystemMessageAutomodLineProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      data-discord-system-message=""
      data-discord-group=""
      className={cn(
        'relative mt-[17px] rounded-r-[4px] pr-6 pl-[72px] text-[16px]/[22px] font-(--dc-weight-body) text-dc-text hover:bg-dc-message-background-hover [[data-discord-system-message]+&]:mt-0',
        message ? 'py-1.5' : 'py-1',
        compact && 'mt-px pl-[1.05rem]',
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!compact && <img className="absolute left-4 size-10 rounded-full" src={hovered ? automodHoverImage : automodImage} alt="" />}
      <div className="w-fit max-w-full">
        <div className="flex min-h-[22px] flex-wrap items-center whitespace-pre text-dc-text-strong">
          <span className="mr-1 font-semibold text-dc-text-brand">AutoMod</span>
          <AppTag type="official" size="sm" className="mr-1 ml-0" />
          {title}
          {time && <time className={cn('ml-1 inline-block h-5 font-medium', compact ? 'text-[11px]/[22px] text-dc-text-muted' : 'text-[12px]/[22px] text-dc-chat-text-muted')}>{time}</time>}
        </div>
        {children}
        {message && <StoppedMessage compact={compact} {...message} {...stopped} />}
      </div>
    </div>
  );
}

type StoppedMessageProps = NonNullable<SystemMessageAutomodLineProps['message']> & Pick<SystemMessageAutomodLineProps, 'compact' | 'details' | 'decision' | 'actions' | 'completed' | 'selected' | 'onJump' | 'onAction'>;

function StoppedMessage({ compact, user, content, keyword, details = [], decision, actions = MESSAGE_ACTIONS, completed = [], selected, onJump, onAction }: StoppedMessageProps) {
  return (
    <>
      <div
        role={onJump ? 'button' : undefined}
        tabIndex={onJump ? 0 : undefined}
        className={cn('mt-1 rounded-t-[8px] bg-dc-background-base-lower p-3', compact && 'ml-[3.3rem]', onJump && 'dc-focus-ring cursor-pointer', selected && 'bg-dc-background-mod-normal')}
        onClick={onJump && ((event) => {
          event.stopPropagation();
          event.preventDefault();
          onJump();
        })}
        onKeyDown={onJump && ((event) => {
          if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.stopPropagation();
          event.preventDefault();
          onJump();
        })}
      >
        <div className="relative -ml-2 min-h-11 py-0.5 pr-6 pl-[72px]">
          <img className="absolute left-4 mt-0.5 size-10 rounded-full object-cover" src={user.avatar} alt="" />
          <div className="text-[16px]/[22px] font-(--dc-weight-link) text-dc-text-strong"><DisplayName roleColor={user.color} {...user.nameStyle}>{user.name}</DisplayName></div>
          <div className="min-w-0 text-[16px]/[22px] whitespace-break-spaces wrap-break-word"><MarkedText content={content} keyword={keyword} /></div>
          {details.length > 0 && <div className="flex items-center text-[12px]/[16px] font-medium text-dc-text-muted"><Dotted items={details} className="mx-2" /></div>}
          {decision && <div className="mt-1 rounded-[4px] bg-dc-background-mod-normal px-2 pt-1 pb-1.5 text-[12px]/[16px] font-medium">{decision}</div>}
        </div>
      </div>
      <div className={cn('rounded-b-[8px] bg-dc-background-base-lowest px-[18px] pt-0.5 pb-1', compact && 'ml-[3.3rem]')}>
        <div className="-ml-2 flex items-center">
          <Actions items={actions} onAction={onAction} />
          {completed.length > 0 && (
            <div className="ml-auto flex">
              {completed.map(({ type, label }) => <Tooltip key={type} label={label}><Icon name={RESULTS[type].icon} size={16} className={cn('box-content pl-1.5', RESULTS[type].className)} /></Tooltip>)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function MarkedText({ content, keyword }: { content: string; keyword: string | undefined }) {
  if (!keyword) return <MarkdownInline type="automod">{content}</MarkdownInline>;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return content.split(new RegExp(`(?<!\\S)(${escaped})(?!\\S)`)).map((part, index) => (
    index % 2 === 1 ? <span key={index} className="bg-dc-yellow-300/30">{part}</span> : part && <MarkdownInline key={index} type="automod">{part}</MarkdownInline>
  ));
}

const ALERTS = {
  raid: { icon: 'circle-error', className: 'text-dc-text-feedback-critical' },
  danger: { icon: 'chat-warning', className: 'text-dc-text-feedback-critical' },
  success: { icon: 'settings-info', className: 'text-dc-text-feedback-positive' },
  info: { icon: 'circle-error', className: 'text-dc-text' },
} as const satisfies Record<string, { icon: IconName; className: string }>;

export interface SystemMessageAlertCardProps {
  /** The first line, in the color of the `variant`. */
  title: string;
  /** `raid` marks unusual DM or mention activity. `danger` is red, `success` is green and `info` has the color of normal text. Each has its own icon. */
  variant?: keyof typeof ALERTS;
  /** The small line under the title, with dots between the parts. A part can be a SystemMessageEnabledBy. */
  details?: readonly ReactNode[];
  /** The words of the links at the bottom. One named `Actions` has a shield. */
  actions?: readonly string[];
  /** Called when you click a link at the bottom, with its words. */
  onAction?: (action: string) => void;
  /** The text that explains the alert. */
  children: ReactNode;
}

export function SystemMessageAlertCard({ title, variant = 'danger', details = [], actions = [], onAction, children }: SystemMessageAlertCardProps) {
  const { icon, className } = ALERTS[variant];
  return (
    <div className="mt-1 mb-3 flex flex-col overflow-hidden rounded-[8px] bg-dc-background-base-lower">
      <div className="flex flex-col gap-2 p-3">
        <div className="flex flex-col items-start gap-0.5">
          <div className={cn('flex items-center gap-1 text-[16px]/[20px] font-semibold', className)}><Icon name={icon} size={16} />{title}</div>
          {details.length > 0 && <div className="flex items-center gap-1 text-[12px]/[16px] font-medium"><Dotted items={details} /></div>}
        </div>
        <div className="text-[16px]/[20px] text-dc-text-muted">{children}</div>
      </div>
      {actions.length > 0 && <div className="bg-dc-background-mod-normal p-1 font-medium"><Actions items={actions} onAction={onAction} /></div>}
    </div>
  );
}

function Actions({ items, onAction }: { items: readonly string[]; onAction: ((action: string) => void) | undefined }) {
  return (
    <div className="flex items-center text-[12px]/[16px]">
      {items.map((label, index) => (
        <Fragment key={label}>
          {index > 0 && <Dot />}
          <span className="flex p-2">
            {label === 'Actions' && <Icon name="shield" size={16} className="mr-1 text-dc-background-brand" />}
            <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-brand hover:underline" onClick={() => onAction?.(label)}>{label}</button>
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export interface SystemMessageEnabledByProps {
  /** Who turned the alerts on, with a small picture and the role color. */
  user: User;
  /** Called when you click their name. */
  onClick?: () => void;
}

export function SystemMessageEnabledBy({ user, onClick }: SystemMessageEnabledByProps) {
  return (
    <span className="flex items-center gap-1">
      Enabled by
      <button type="button" className="dc-focus-ring flex cursor-pointer items-center gap-[3px] rounded-[4px] whitespace-pre" onClick={onClick}>
        <img className="size-4 rounded-full object-cover" src={user.avatar} alt="" />
        <DisplayName roleColor={user.color} {...user.nameStyle}>{`@${user.name}`}</DisplayName>
      </button>
    </span>
  );
}

function Dotted({ items, className }: { items: readonly ReactNode[]; className?: string }) {
  return items.map((item, index) => (
    <Fragment key={index}>
      {index > 0 && <Dot className={className} />}
      <span>{item}</span>
    </Fragment>
  ));
}

function Dot({ className }: { className?: string }) {
  return <span className={cn('size-1 shrink-0 rounded-full bg-dc-background-mod-subtle', className)} />;
}
