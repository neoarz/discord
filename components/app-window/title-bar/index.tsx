import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { KeyCombo } from '#components/key-combo';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';

export interface TitleBarProps extends Omit<ComponentProps<'header'>, 'title'> {
  /** Which window buttons are drawn: colored dots on the left for macOS, or three buttons on the right for Windows. */
  platform?: 'macos' | 'windows';
  /** Where you are, in the middle: the server, or a page such as "Direct Messages". Hidden when `tabs` is set. */
  title?: string;
  /** An icon before the title, such as `clyde` for Direct Messages. Without one, the title is a server. */
  icon?: IconName;
  /** The picture of the server. Without one, its initials are drawn. Not used with `icon`. */
  iconUrl?: string;
  /** The height: 24, 32 or 40 pixels. Use `sm` for small windows beside the main one, and `lg` with tabs. */
  size?: keyof typeof SIZES;
  /** A TitleBarHistory, on the left. */
  history?: ReactNode;
  /** A ChannelTabBar in place of the title. */
  tabs?: ReactNode;
  /** Called by the three buttons of Windows, and with `maximize` by a double click on the bar. macOS draws its own dots, so they call nothing. */
  onWindowAction?: (action: WindowAction) => void;
  /** TitleBarButtons, on the right. */
  children?: ReactNode;
}

type WindowAction = 'minimize' | 'maximize' | 'close';

const SIZES = { sm: 'h-6', md: 'h-8', lg: 'h-10' } as const;

export function TitleBar({ platform = 'macos', title, icon, iconUrl, size = 'md', history, tabs, onWindowAction, className, children, ...props }: TitleBarProps) {
  const isMac = platform === 'macos';

  function maximize(event: MouseEvent) {
    if (!(event.target instanceof Element) || event.target.closest('button')) return;
    if (event.target === event.currentTarget || event.target.closest('[data-window-title], [data-channel-tabs]')) onWindowAction?.('maximize');
  }

  return (
    <header
      className={cn('relative flex shrink-0 items-center justify-between gap-2 bg-dc-background-base-lowest font-dc text-dc-text select-none', SIZES[size], isMac && 'pr-3', className)}
      onDoubleClick={maximize}
      {...props}
    >
      {title && !tabs && (
        <div data-window-title="" className="absolute inset-0 flex items-center justify-center">
          <div className="inline-flex max-w-1/2 items-center justify-center gap-2 text-[14px]/[18px] font-medium">
            {icon ? <Icon name={icon} size={18} className="shrink-0" /> : <ServerIcon name={title} src={iconUrl} size={16} className="shrink rounded-[4px] font-normal" />}
            <span className="truncate">{title}</span>
          </div>
        </div>
      )}
      <div className={cn('relative z-1 flex items-center gap-2 self-stretch', tabs && 'min-w-0 flex-1')}>
        {isMac && <TrafficLights className={size === 'lg' ? 'pl-3.5' : 'pl-[9px]'} />}
        {history && <div className={cn(!isMac && 'flex min-w-[72px] justify-center')}>{history}</div>}
        {tabs}
      </div>
      <div className="relative z-1 flex shrink-0 items-center gap-3">
        {children}
        {!isMac && <WindowButtons size={size} hasDivider={Boolean(children)} onAction={onWindowAction} />}
      </div>
    </header>
  );
}

/** macOS draws these itself. They end 86 pixels from the edge, above the icons of the channel list. */
function TrafficLights({ className }: { className: string }) {
  return (
    <span aria-hidden className={cn('-mr-2 flex w-[86px] shrink-0 items-center gap-[9px]', className)}>
      {['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'].map((color) => <span key={color} className={cn('size-3.5 rounded-full shadow-[inset_0_0_0_0.5px_#0000001f]', color)} />)}
    </span>
  );
}

const WINDOW_BUTTON_CLASS = 'flex cursor-pointer items-center justify-center';
const WINDOW_BUTTON_SIZES = { sm: { button: 'size-6', divider: 'before:h-3' }, md: { button: 'size-8', divider: 'before:h-5' }, lg: { button: 'size-10', divider: 'before:h-7' } } as const satisfies Record<keyof typeof SIZES, object>;
const PLAIN_WINDOW_BUTTON_CLASS = 'hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover active:bg-dc-interactive-background-active active:text-dc-interactive-text-active';

function WindowButtons({ size, hasDivider, onAction }: { size: keyof typeof SIZES; hasDivider: boolean; onAction?: (action: WindowAction) => void }) {
  const { button, divider } = WINDOW_BUTTON_SIZES[size];
  return (
    <div className={cn('flex items-center justify-end gap-1 text-dc-interactive-text', hasDivider && ['before:mx-1 before:block before:border-l before:border-dc-border-subtle', divider])}>
      <button type="button" tabIndex={-1} aria-label="Minimize" className={cn(WINDOW_BUTTON_CLASS, button, PLAIN_WINDOW_BUTTON_CLASS)} onClick={() => onAction?.('minimize')}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><rect fill="currentColor" width="10" height="1" x="1" y="6" /></svg>
      </button>
      <button type="button" tabIndex={-1} aria-label="Maximize" className={cn(WINDOW_BUTTON_CLASS, button, PLAIN_WINDOW_BUTTON_CLASS)} onClick={() => onAction?.('maximize')}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><rect width="9" height="9" x="1.5" y="1.5" fill="none" stroke="currentColor" /></svg>
      </button>
      <button type="button" tabIndex={-1} aria-label="Close" className={cn(WINDOW_BUTTON_CLASS, button, 'hover:bg-dc-control-critical-primary-background hover:text-dc-control-critical-primary-text')} onClick={() => onAction?.('close')}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <polygon fill="currentColor" fillRule="evenodd" points="11 1.576 6.583 6 11 10.424 10.424 11 6 6.583 1.576 11 1 10.424 5.417 6 1 1.576 1.576 1 6 5.417 10.424 1" />
        </svg>
      </button>
    </div>
  );
}

const BUTTON_CLASS = 'dc-focus-ring relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px]';

export interface TitleBarHistoryProps {
  /** Which keys the tooltips show. Use the same value as in the TitleBar. */
  platform?: 'macos' | 'windows';
  /** Set it to false to fade the back arrow. It cannot be clicked then. */
  canGoBack?: boolean;
  /** Makes the forward arrow clickable. */
  canGoForward?: boolean;
  /** Called by the back arrow. */
  onBack?: () => void;
  /** Called by the forward arrow. */
  onForward?: () => void;
  /** Called by the search button, shown only when this is set. Discord shows it beside channel tabs. */
  onSearch?: () => void;
}

export function TitleBarHistory({ platform = 'macos', canGoBack = true, canGoForward, onBack, onForward, onSearch }: TitleBarHistoryProps) {
  const windows = platform === 'windows';
  const keys = windows ? 'windows' : 'mac';
  const directions = [
    { icon: 'arrow-large-left', label: 'Go back', shortcut: windows ? 'alt+left' : 'mod+[', enabled: canGoBack, onClick: onBack },
    { icon: 'arrow-large-right', label: 'Go forward', shortcut: windows ? 'alt+right' : 'mod+]', enabled: canGoForward, onClick: onForward },
  ] as const;
  return (
    <div className={cn('flex items-center', !windows && 'gap-2', !windows && onSearch && 'pr-2')}>
      <div className={windows ? 'flex w-[72px] shrink-0 items-center justify-center gap-2' : 'contents'}>
        {directions.map(({ icon, label, shortcut, enabled, onClick }) => (
          <Tooltip key={icon} label={enabled ? <>{label}<KeyCombo shortcut={shortcut} platform={keys} className="mt-1 justify-center" /></> : null} side="bottom">
            <button
              type="button"
              aria-label={label}
              disabled={!enabled}
              className={cn(BUTTON_CLASS, 'text-dc-interactive-icon enabled:hover:bg-dc-interactive-background-hover enabled:hover:text-dc-interactive-icon-hover enabled:active:bg-dc-interactive-background-active enabled:active:text-dc-interactive-icon-active disabled:cursor-default disabled:opacity-30')}
              onClick={onClick}
            >
              <Icon name={icon} size={16} />
            </button>
          </Tooltip>
        ))}
      </div>
      {onSearch && (
        <div className={windows ? 'ml-1.5 flex shrink-0 px-2' : 'contents'}>
          <Tooltip label={<>Search<KeyCombo shortcut="mod+k" platform={keys} className="mt-1 justify-center" /></>} side="bottom">
            <button type="button" aria-label="Search" className={cn(BUTTON_CLASS, 'text-dc-icon-muted hover:bg-dc-interactive-background-hover hover:text-dc-interactive-icon-hover active:bg-dc-interactive-background-active active:text-dc-interactive-icon-active')} onClick={onSearch}>
              <Icon name="magnifying-glass" size={16} />
            </button>
          </Tooltip>
        </div>
      )}
    </div>
  );
}

export interface TitleBarButtonProps extends ComponentProps<'button'> {
  /** The picture on the button: `inbox`, `circle-question` for Help or `download` for an update. */
  icon: IconName;
  /** The tooltip and accessible name. */
  label: string;
  /** Turns the icon green, for an update that is ready. */
  variant?: 'success';
  /** What the button opens is open. The icon gets brighter. */
  selected?: boolean;
  /** Draws a dot on the icon, for something new. */
  unread?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

const UNREAD_CUTOUT = 'radial-gradient(circle at 13.5px 13.5px, transparent 4.5px, #000 5px)';

export function TitleBarButton({ icon, label, variant, selected, unread, hovered, className, ...props }: TitleBarButtonProps) {
  return (
    <Tooltip label={label} side="bottom">
      <button
        type="button"
        aria-label={label}
        data-discord-hovered={hovered || undefined}
        className={cn(
          BUTTON_CLASS,
          'text-dc-icon-muted enabled:dc-hover:bg-dc-interactive-background-hover enabled:dc-hover:text-dc-interactive-icon-hover enabled:active:bg-dc-interactive-background-active enabled:active:text-dc-interactive-icon-active disabled:cursor-default disabled:opacity-50',
          !props.disabled && (selected || props['aria-expanded'] === true || props['aria-expanded'] === 'true') && 'text-dc-interactive-icon-active',
          variant === 'success' && 'text-dc-green-360 enabled:dc-hover:text-dc-green-360',
          className,
        )}
        {...props}
      >
        <Icon name={icon} size={18} style={unread ? { mask: UNREAD_CUTOUT } : undefined} />
        {unread && <span className="absolute right-[4.5px] bottom-[4.5px] size-1.5 rounded-full bg-dc-background-feedback-notification" />}
      </button>
    </Tooltip>
  );
}
