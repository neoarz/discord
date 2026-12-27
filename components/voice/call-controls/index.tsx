import { useRef, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from 'react';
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
  active: 'bg-white/10 text-white',
  success: 'bg-dc-opacity-green-12 text-dc-green-300 dc-hover:bg-dc-opacity-green-24 active:bg-dc-opacity-green-36',
  danger: 'bg-dc-opacity-red-12 text-dc-red-400 dc-hover:bg-dc-opacity-red-16 active:bg-dc-opacity-red-24',
  join: 'bg-dc-green-360 text-white',
  disconnect: 'bg-dc-control-critical-primary-background text-dc-control-critical-primary-text dc-hover:bg-dc-control-critical-primary-background-hover active:bg-dc-control-critical-primary-background-active',
} as const;

const BUTTON_CLASS = 'dc-focus-ring flex cursor-pointer items-center justify-center transition-[background-color,color] duration-150 ease-in-out disabled:cursor-not-allowed disabled:opacity-50';

export interface CallControlsButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The picture on the button. The arrow of a camera or a microphone is named after it, such as "More Camera Options". */
  icon: IconName;
  /** The tooltip and accessible name. Say what a click does, such as "Mute". */
  label: string;
  /** The color, chosen by the state of what the button controls. */
  variant?: keyof typeof VARIANTS;
  /** A ContextMenu, opened by an arrow beside the button. The button itself still calls `onClick`. */
  menu?: ReactNode;
  /** Keeps the menu open, for screenshots. */
  open?: boolean;
  /** Draws a larger button with its own border, to stand outside of a section, as Disconnect does. With `menu`, a box in the color of `variant` holds the button and its arrow. */
  wide?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

const NARROW = '(max-width: 456px)';

function subscribe(resize: () => void) {
  const query = window.matchMedia(NARROW);
  query.addEventListener('change', resize);
  return () => query.removeEventListener('change', resize);
}

export function CallControlsButton({ icon, label, variant = 'default', menu, open, wide, hovered, className, onClick, onContextMenu, ...props }: CallControlsButtonProps) {
  const [layer, setLayer] = useState<HTMLElement | null>(null);
  const trigger = useRef<HTMLSpanElement>(null);
  const narrow = useSyncExternalStore(subscribe, () => window.matchMedia(NARROW).matches, () => false);
  const camera = icon === 'video' || icon === 'video-slash' || icon === 'video-deny';
  const button = (
    <Tooltip label={label}>
      <button
        type="button"
        aria-label={label}
        aria-haspopup={menu ? 'menu' : undefined}
        aria-expanded={menu ? layer !== null : undefined}
        onContextMenu={onContextMenu ?? (menu ? (event) => {
          event.preventDefault();
          if (!layer) trigger.current?.click();
        } : undefined)}
        data-discord-hovered={hovered || undefined}
        className={cn(
          BUTTON_CLASS, 'rounded-[8px] p-2.5', VARIANTS[variant],
          narrow && 'p-2',
          wide && !menu && ['rounded-[12px] border border-dc-border-muted', narrow ? 'px-5 py-3' : 'px-[22px] py-3.5'],
          menu && !wide && !narrow && 'rounded-r-none',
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
    <span onClick={(event) => event.stopPropagation()} className={cn('group/pair flex', wide && !narrow && ['rounded-[12px] border border-dc-border-muted p-1', variant === 'join' && 'bg-dc-green-360 py-0', variant === 'disconnect' && 'bg-dc-control-critical-primary-background'])}>
      <Popout side="top" align={camera && !wide ? 'end' : 'center'} spacing={!wide && (camera || icon.startsWith('screen')) ? 16 : 8} animation="fade" open={open} content={<div ref={setLayer} className="contents">{menu}</div>}>
        <span ref={trigger} className="flex">
          {button}
          {!narrow && <button
            type="button"
            aria-label={camera ? 'More Camera Options' : icon.startsWith('microphone') ? 'More Microphone Options' : 'More Options'}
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
          </button>}
        </span>
      </Popout>
    </span>
  );
}
