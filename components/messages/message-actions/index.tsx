import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface MessageActionsProps extends ComponentProps<'div'> {
  /** The buttons that replace the normal ones while Shift is held. */
  shiftActions?: ReactNode;
}

/** The bar over the top right corner of a message. Pass it to `actions` of a Message. */
export function MessageActions({ shiftActions, className, children, onClick, onContextMenu, ...props }: MessageActionsProps) {
  const isExpanded = useShiftKey(shiftActions !== undefined);
  return (
    <div
      role="group"
      aria-label="Message Actions"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      onContextMenu={(event) => {
        event.stopPropagation();
        onContextMenu?.(event);
      }}
      className={cn(
        'flex w-max items-center rounded-[8px] border border-dc-border-muted bg-dc-background-surface-high p-0.5 shadow-dc-low transition-shadow duration-100 ease-out select-none hover:border-dc-border-subtle hover:shadow-dc-medium has-data-discord-hovered:border-dc-border-subtle has-data-discord-hovered:shadow-dc-medium',
        className,
      )}
      {...props}
    >
      {isExpanded ? shiftActions : children}
    </div>
  );
}

function useShiftKey(isEnabled: boolean): boolean {
  const [isHeld, setIsHeld] = useState(false);
  useEffect(() => {
    if (!isEnabled) return;
    const controller = new AbortController();
    const { signal } = controller;
    const update = (event: KeyboardEvent | MouseEvent) => setIsHeld(event.shiftKey);
    window.addEventListener('keydown', update, { signal });
    window.addEventListener('keyup', update, { signal });
    window.addEventListener('mousemove', update, { signal });
    window.addEventListener('blur', () => setIsHeld(false), { signal });
    return () => controller.abort();
  }, [isEnabled]);
  return isEnabled && isHeld;
}

export interface MessageActionProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The tooltip and accessible name. For an emoji, its name with colons, such as `:fire:`. */
  label: string;
  /** The icon of the button, 20 pixels. */
  icon?: IconName;
  /** An emoji in place of `icon`, for a quick reaction: the character, or the URL of a custom one. */
  emoji?: string;
  /** A smaller second line in the tooltip, for a quick reaction. */
  hint?: 'Click to react' | 'Click to remove';
  /** Makes the icon red, for an action such as Delete. */
  variant?: 'danger';
  /** Keeps the background filled, for a reaction you already added or a menu that is open. */
  selected?: boolean;
  /** Draws the button as if the pointer is over it, with its tooltip open. */
  hovered?: boolean;
}

export function MessageAction({ label, icon, emoji, hint, variant, selected, hovered, disabled, className, ...props }: MessageActionProps) {
  const isDrawnHovered = hovered && !disabled;
  const graphicClass = cn('block size-5 motion-safe:transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-enabled/action:group-hover/action:scale-110 group-enabled/action:group-active/action:scale-100', isDrawnHovered && 'scale-110');
  return (
    <Tooltip label={hint ? <TwoLines title={label} hint={hint} /> : label} open={hovered} className="max-w-[300px]">
      <button
        type="button"
        aria-label={emoji ? `Click to ${selected ? 'remove' : 'react with'} ${label.replace(/^:|:$/g, '')}` : label}
        disabled={disabled}
        data-discord-hovered={isDrawnHovered || undefined}
        className={cn(
          'dc-focus-ring group/action flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] p-0.5 enabled:hover:bg-dc-interactive-background-hover enabled:active:bg-dc-interactive-background-active disabled:cursor-default disabled:opacity-50',
          variant === 'danger' ? 'text-dc-text-feedback-critical' : 'text-dc-interactive-text enabled:hover:text-dc-interactive-text-active',
          selected && !disabled && 'bg-dc-interactive-background-selected text-dc-interactive-text-active',
          isDrawnHovered && 'bg-dc-interactive-background-hover',
          isDrawnHovered && variant !== 'danger' && 'text-dc-interactive-text-active',
          className,
        )}
        {...props}
      >
        {emoji && <Emoji value={emoji} className={graphicClass} />}
        {icon && <Icon name={icon} size={20} className={graphicClass} />}
      </button>
    </Tooltip>
  );
}

function TwoLines({ title, hint }: { title: string; hint: string }) {
  return (
    <>
      <span className="block text-dc-text-strong">{title}</span>
      <span className="block text-[12px]/[16px] font-normal">{hint}</span>
    </>
  );
}

export function MessageActionSeparator() {
  return <span className="mx-1 my-0.5 h-6 w-px rounded-full bg-dc-border-subtle" />;
}
