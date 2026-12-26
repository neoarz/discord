import { useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Popout } from '#components/popout';
import { Tooltip } from '#components/tooltip';

/** Holds CallControlsSections and wide CallControlsButtons side by side. */
export function CallControls({ className, ...props }: ComponentProps<'div'>) {
  return <div role="toolbar" data-discord-theme="onyx" className={cn('flex w-fit items-center gap-3 font-dc', className)} {...props} />;
}

export function CallControlsSection({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex items-center justify-center gap-2 rounded-[12px] border border-dc-border-muted bg-dc-background-surface-high p-1', className)} {...props} />;
}

const VARIANTS = {
  default: 'text-white dc-hover:bg-white/10',
  active: 'bg-white text-dc-primary-860 dc-hover:bg-dc-primary-130',
  success: 'bg-dc-opacity-green-12 text-dc-green-300 dc-hover:bg-dc-opacity-green-24 active:bg-dc-opacity-green-36',
  danger: 'bg-dc-opacity-red-12 text-dc-red-400 dc-hover:bg-dc-opacity-red-16 active:bg-dc-opacity-red-24',
  join: 'bg-dc-green-360 text-white',
  disconnect: 'bg-dc-control-critical-primary-background text-dc-control-critical-primary-text dc-hover:bg-dc-control-critical-primary-background-hover active:bg-dc-control-critical-primary-background-active',
} as const;

const BUTTON_CLASS = 'dc-focus-ring flex cursor-pointer items-center justify-center transition-[background-color,color] duration-150 ease-in-out disabled:cursor-not-allowed disabled:opacity-50';

export interface CallControlsButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The picture on the button. The arrow of a camera icon is named "More Camera Options". */
  icon: IconName;
  /** The tooltip and accessible name. Say what a click does, such as "Mute". */
  label: string;
  /** The color, chosen by the state of what the button controls. */
  variant?: keyof typeof VARIANTS;
  /** A ContextMenu, opened by an arrow beside the button. The button itself still calls `onClick`. */
  menu?: ReactNode;
  /** Keeps the menu open, for screenshots. */
  open?: boolean;
  /** Draws a larger button with its own border, to stand outside of a section, as Disconnect does. With `menu`, the box around it is always green. */
  wide?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

export function CallControlsButton({ icon, label, variant = 'default', menu, open, wide, hovered, className, onClick, ...props }: CallControlsButtonProps) {
  const [layer, setLayer] = useState<HTMLElement | null>(null);
  const camera = icon === 'video' || icon === 'video-slash' || icon === 'video-deny';
  const button = (
    <Tooltip label={label}>
      <button
        type="button"
        aria-label={label}
        data-discord-hovered={hovered || undefined}
        className={cn(
          BUTTON_CLASS, 'rounded-[8px] p-2.5', VARIANTS[variant],
          wide && !menu && 'rounded-[12px] border border-dc-border-muted px-[22px] py-3.5',
          menu && !wide && 'rounded-r-none',
          menu && variant === 'default' && 'group-hover/pair:not-hover:not-data-discord-hovered:bg-dc-background-mod-muted group-has-[div:popover-open]/pair:not-hover:bg-dc-background-mod-muted',
          className,
        )}
        onClick={(event) => {
          if (menu) event.stopPropagation();
          onClick?.(event);
        }}
        {...props}
      >
        <Icon name={icon} size={20} />
      </button>
    </Tooltip>
  );
  if (!menu) return button;
  return (
    <span className={cn('group/pair flex', wide && 'rounded-[12px] border border-dc-border-muted bg-dc-green-360 px-1')}>
      <Popout side="top" align={camera && !wide ? 'end' : 'center'} spacing={camera && !wide ? 16 : 8} open={open} content={<div ref={setLayer} className="contents">{menu}</div>}>
        <span className="flex">
          {button}
          <button
            type="button"
            aria-label={camera ? 'More Camera Options' : 'More Options'}
            aria-haspopup="menu"
            aria-expanded={layer !== null}
            className={cn(
              BUTTON_CLASS, VARIANTS[variant],
              wide ? 'w-6 rounded-[8px]' : 'ml-px w-5 rounded-r-[8px]',
              variant === 'default' && 'group-hover/pair:not-hover:bg-dc-background-mod-muted group-has-[div:popover-open]/pair:bg-white/10!',
              variant === 'success' && 'group-has-[div:popover-open]/pair:bg-dc-opacity-green-24',
              variant === 'danger' && 'group-has-[div:popover-open]/pair:bg-dc-opacity-red-16',
            )}
          >
            <Icon name="chevron-small-down" size={16} className="group-has-[div:popover-open]/pair:rotate-180" />
          </button>
        </span>
      </Popout>
    </span>
  );
}
