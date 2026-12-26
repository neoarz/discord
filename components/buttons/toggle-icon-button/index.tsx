import { useState, type ComponentProps } from 'react';
import { cn, setFocusRing } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const VARIANTS = {
  default: [
    'text-dc-togglebutton-icon enabled:hover:border-dc-control-secondary-border enabled:hover:bg-dc-control-secondary-background-hover enabled:active:border-dc-togglebutton-border-active enabled:active:bg-dc-control-secondary-background-active',
    'aria-pressed:border-dc-togglebutton-border-selected aria-pressed:bg-dc-togglebutton-background-selected aria-pressed:text-dc-togglebutton-icon-selected enabled:aria-pressed:hover:border-dc-togglebutton-border-selected enabled:aria-pressed:hover:bg-dc-togglebutton-background-selected-hover enabled:aria-pressed:active:border-dc-togglebutton-border-active enabled:aria-pressed:active:bg-dc-togglebutton-background-selected-active enabled:aria-pressed:active:text-dc-togglebutton-icon',
  ],
  danger: [
    'text-dc-togglebutton-critical-icon enabled:hover:border-dc-control-secondary-border enabled:hover:bg-dc-control-secondary-background-hover enabled:active:border-dc-togglebutton-critical-border-active enabled:active:bg-dc-control-secondary-background-active enabled:active:text-dc-togglebutton-critical-icon-selected',
    'aria-pressed:border-transparent aria-pressed:bg-dc-togglebutton-critical-background-selected aria-pressed:text-dc-togglebutton-critical-icon-selected enabled:aria-pressed:hover:border-transparent enabled:aria-pressed:hover:bg-dc-togglebutton-critical-background-selected-hover enabled:aria-pressed:active:border-dc-togglebutton-critical-border-active enabled:aria-pressed:active:bg-dc-togglebutton-background-selected-active',
  ],
  'icon-only': [
    'text-dc-togglebutton-icon-only-icon enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:hover:text-dc-togglebutton-icon-only-icon-hover enabled:active:bg-dc-control-icon-only-background-active',
    'aria-pressed:text-dc-togglebutton-icon-only-icon-selected',
  ],
} as const;

const SIZES = {
  xs: { box: 'size-6 rounded-[4px]', icon: 12 },
  sm: { box: 'size-8 rounded-[8px]', icon: 16 },
  md: { box: 'size-10 rounded-[8px]', icon: 20 },
} as const;

export interface ToggleIconButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'onSelect'> {
  /** The picture in the button, also while it is on if there is no `selectedIcon`. */
  icon: IconName;
  /** Takes the place of `icon` while the button is on. */
  selectedIcon?: IconName;
  /** The tooltip, also read by screen readers. Use `aria-label` in its place to leave out the tooltip. */
  label?: string;
  /** How it looks while on: `default` gets a filled background, `danger` a red one, and with `icon-only` just the icon changes color. */
  variant?: keyof typeof VARIANTS;
  /** Its width and height: 24, 32 or 40 pixels. */
  size?: keyof typeof SIZES;
  /** Whether it is on, when you keep the state yourself. Change it in `onSelect`. */
  selected?: boolean;
  /** Whether it starts on, when the button keeps its own state. */
  defaultSelected?: boolean;
  /** Called on a click with the new state: `true` when it turns on. */
  onSelect?: (selected: boolean) => void;
}

export function ToggleIconButton({ icon, selectedIcon = icon, label, variant = 'default', size = 'md', selected, defaultSelected = false, onSelect, onClick, className, onFocus, ...props }: ToggleIconButtonProps) {
  const [isPressed, setIsPressed] = useState(defaultSelected);
  const isSelected = selected ?? isPressed;
  const { box, icon: iconSize } = SIZES[size];
  const button = (
    <button
      type="button"
      onFocus={(event) => {
        setFocusRing(event.currentTarget);
        onFocus?.(event);
      }}
      aria-label={label}
      aria-pressed={isSelected}
      className={cn('dc-focus-ring flex shrink-0 cursor-pointer items-center justify-center border border-transparent transition-colors duration-50 ease-in hover:duration-150 hover:ease-out disabled:cursor-not-allowed disabled:opacity-50', box, VARIANTS[variant], className)}
      onClick={(event) => {
        setIsPressed(!isSelected);
        onSelect?.(!isSelected);
        onClick?.(event);
      }}
      {...props}
    >
      <Icon name={isSelected ? selectedIcon : icon} size={iconSize} />
    </button>
  );
  return label ? <Tooltip label={label}>{button}</Tooltip> : button;
}
